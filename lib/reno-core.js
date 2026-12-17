/* reno-core.js — 装修交付验收台核心（零依赖，浏览器与 Node 通用）。比例与阈值都是「建议值」。 */
(function (root) {
  'use strict';
  function r2(x) { return Math.round(x * 100) / 100; }
  /** 水压试验（GB 50242-2002 第 4.2.1 条，设计未注明时）：试验压力 = 工作压力 × 1.5，且不小于 0.6 MPa */
  function testPressure(workMPa) { var w = Number(workMPa); if (!(w > 0)) return null; return r2(Math.max(w * 1.5, 0.6)); }
  /** 判定塑料给水管试压记录：试验压力下稳压 1h 压降 ≤ 0.05 MPa；再在工作压力 1.15 倍下稳压 2h 压降 ≤ 0.03 MPa；还要不渗不漏 */
  function judgePlastic(o) {
    var tp = testPressure(o.workMPa), out = { testMPa: tp, stage2MPa: o.workMPa > 0 ? r2(o.workMPa * 1.15) : null, items: [], ok: true };
    function chk(name, cond, why) { out.items.push({ name: name, ok: !!cond, why: why }); if (!cond) out.ok = false; }
    if (tp == null) { out.ok = false; out.items.push({ name: '工作压力', ok: false, why: '先填工作压力' }); return out; }
    chk('初始压力达到试验压力', Number(o.startMPa) >= tp, '记录的起始压力 ' + o.startMPa + ' MPa，应 ≥ ' + tp + ' MPa');
    var d1 = r2(Number(o.startMPa) - Number(o.after1hMPa)); chk('稳压 1h 压降 ≤ 0.05 MPa', d1 <= 0.05 && d1 >= 0, '压降 ' + d1 + ' MPa');
    var d2 = r2(Number(o.stage2StartMPa) - Number(o.after2hMPa)); chk('1.15 倍工作压力下稳压 2h 压降 ≤ 0.03 MPa', d2 <= 0.03 && d2 >= 0 && Number(o.stage2StartMPa) >= out.stage2MPa - 0.005, '第二段起始 ' + o.stage2StartMPa + ' MPa（应约 ' + out.stage2MPa + '），压降 ' + d2 + ' MPa');
    chk('各连接处不渗不漏', !!o.noLeak, o.noLeak ? '已勾选' : '未确认');
    return out;
  }
  /** 报价比较：复算每行合价，找出申报合价对不上、漏项、单价离群 */
  function compareQuotes(items, quotes) {
    var res = quotes.map(function (q) { return { id: q.id, name: q.name, declared: q.declaredTotal, computed: 0, rows: [], missing: [], mismatch: [] }; });
    items.forEach(function (it) {
      var prices = [];
      quotes.forEach(function (q, i) { var l = q.lines[it.id]; if (!l) { res[i].missing.push(it.name); return; }
        var sum = r2(l.qty * l.unit); res[i].computed = r2(res[i].computed + sum); prices.push(l.unit);
        if (l.amount != null && Math.abs(l.amount - sum) > 0.5) res[i].mismatch.push(it.name + '：写 ' + l.amount + '，复算 ' + sum); res[i].rows.push({ id: it.id, sum: sum }); });
      var s = prices.slice().sort(function (a, b) { return a - b; }), med = s.length ? s[Math.floor((s.length - 1) / 2)] : 0;
      quotes.forEach(function (q, i) { var l = q.lines[it.id]; if (l && med && (l.unit > med * 1.5 || l.unit < med * 0.6)) res[i].mismatch.push(it.name + '：单价 ' + l.unit + ' 偏离中位数 ' + med + ' 较多（建议值：±50%/−40%）'); });
    });
    res.forEach(function (x) { x.totalDiff = x.declared != null ? r2(x.declared - x.computed) : null; });
    return res;
  }
  /** 变更累计：只算已书面确认的；未签字的单列 */
  function changeSummary(base, changes, capPct) {
    var signed = changes.filter(function (c) { return c.signed; }), unsigned = changes.filter(function (c) { return !c.signed; });
    var add = r2(signed.reduce(function (a, c) { return a + Number(c.amount || 0); }, 0)), pend = r2(unsigned.reduce(function (a, c) { return a + Number(c.amount || 0); }, 0));
    var pct = base ? r2(add / base * 100) : 0, pctAll = base ? r2((add + pend) / base * 100) : 0;
    var level = pctAll > capPct ? 'over' : pctAll > capPct * 0.8 ? 'near' : 'ok';
    return { signedTotal: add, pendingTotal: pend, pct: pct, pctAll: pctAll, cap: capPct, level: level, unsignedCount: unsigned.length, newContract: r2(base + add) };
  }
  /** 阶段闸门：业主项全勾 + 专业项都有签字记录 才算通过；前一阶段没过，后一阶段锁住 */
  function gates(stages, state) {
    var prevOk = true;
    return stages.map(function (s) {
      var own = s.items.filter(function (i) { return i.who === 'owner'; }), pro = s.items.filter(function (i) { return i.who === 'pro'; });
      var ownDone = own.filter(function (i) { return state[i.id]; }).length, proDone = pro.filter(function (i) { return state[i.id]; }).length;
      var passed = prevOk && ownDone === own.length && proDone === pro.length;
      var g = { id: s.id, locked: !prevOk, passed: passed, ownDone: ownDone, ownTotal: own.length, proDone: proDone, proTotal: pro.length };
      prevOk = passed; return g;
    });
  }
  /** 付款：每笔款绑定一个阶段，阶段通过才可付 */
  function payments(contract, plan, gateList) {
    var byId = {}; gateList.forEach(function (g) { byId[g.id] = g; });
    var acc = 0; return plan.map(function (p) { var amt = r2(contract * p.pct / 100); acc = r2(acc + amt); var ok = !!(byId[p.stage] && byId[p.stage].passed); return { label: p.label, pct: p.pct, amount: amt, cumulative: acc, payable: ok && !p.afterWarranty, waitWarranty: ok && !!p.afterWarranty, stage: p.stage }; });
  }
  var api = { testPressure: testPressure, judgePlastic: judgePlastic, compareQuotes: compareQuotes, changeSummary: changeSummary, gates: gates, payments: payments, r2: r2 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.RenoCore = api;
})(this);
