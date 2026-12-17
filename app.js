(function () {
  'use strict';
  var R = window.RenoCore, P = window.PROJECT, $ = function (s) { return document.querySelector(s); };
  var KEY = 'chat25-state-v1', st;
  function fresh() { return { checks: {}, changes: JSON.parse(JSON.stringify(P.changes)), pick: 'A', cap: 5 }; }
  try { st = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { st = fresh(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function yuan(x) { return Number(x).toLocaleString('zh-CN', { maximumFractionDigits: 2 }); }
  var Q = R.compareQuotes(P.items, P.quotes);
  function contract() { var q = Q.filter(function (x) { return x.id === st.pick; })[0]; return q ? q.computed : 0; }
  function drawStages() {
    var g = R.gates(P.stages, st.checks);
    $('#stages').innerHTML = P.stages.map(function (s, i) { var x = g[i];
      var cls = x.passed ? 'pass' : x.locked ? 'lock' : 'open';
      return '<article class="stage ' + cls + '" data-stage="' + s.id + '"><header><span class="no">' + (i + 1) + '</span><h4>' + esc(s.name) + '</h4><span class="state">' + (x.passed ? '已通过' : x.locked ? '锁住：上一阶段未过' : '进行中') + '</span></header>' +
        '<p class="cnt">业主核对 ' + x.ownDone + '/' + x.ownTotal + ' · 专业判断 ' + x.proDone + '/' + x.proTotal + '</p><ul>' + s.items.map(function (it) {
          return '<li class="' + it.who + '"><label><input type="checkbox" data-id="' + it.id + '"' + (st.checks[it.id] ? ' checked' : '') + (x.locked ? ' disabled' : '') + '> <span class="who">' + (it.who === 'owner' ? '业主可核对' : '需专业判断') + '</span> ' + esc(it.text) + (it.who === 'pro' ? '（勾选 = 已拿到专业人员签字的记录）' : '') + '</label><small>' + esc(it.src) + '</small></li>'; }).join('') + '</ul></article>'; }).join('');
    return g;
  }
  function drawPay(g) { var ps = R.payments(contract(), P.payPlan, g);
    $('#pay').innerHTML = '<p class="tiny">合同价按所选报价复算合计 ' + yuan(contract()) + ' 元（不含已确认变更）。</p><table class="mini"><thead><tr><th>款项</th><th>比例</th><th>金额（元）</th><th>状态</th></tr></thead><tbody>' + ps.map(function (p) {
      return '<tr class="' + (p.payable ? 'ok' : 'wait') + '"><td>' + esc(p.label) + '</td><td>' + p.pct + '%</td><td class="num">' + yuan(p.amount) + '</td><td>' + (p.payable ? '可付' : p.waitWarranty ? '保修期满后' : '等验收') + '</td></tr>'; }).join('') + '</tbody></table>'; }
  function drawChg() { var s = R.changeSummary(contract(), st.changes, st.cap);
    var cls = { ok: 'ok', near: 'near', over: 'over' }[s.level];
    $('#chg-sum').innerHTML = '<p class="sum ' + cls + '">已确认增项 ' + yuan(s.signedTotal) + ' 元（' + s.pct + '%）；含未签字 ' + yuan(s.pendingTotal) + ' 元后为 ' + s.pctAll + '%，上限 ' + s.cap + '%。' + (s.level === 'over' ? ' 超过上限，先停下来重新谈。' : s.level === 'near' ? ' 接近上限。' : '') + (s.unsignedCount ? ' 有 ' + s.unsignedCount + ' 条还没书面确认，别先施工。' : '') + '</p>';
    $('#chg tbody').innerHTML = st.changes.map(function (c, i) { return '<tr><td>' + esc(c.text) + '</td><td class="num">' + yuan(c.amount) + '</td><td><label><input type="checkbox" class="sg" data-i="' + i + '"' + (c.signed ? ' checked' : '') + '><span class="sr">第 ' + (i + 1) + ' 条已签字</span></label></td><td><button type="button" class="del" data-i="' + i + '" aria-label="删除变更 ' + esc(c.text) + '">删</button></td></tr>'; }).join(''); }
  function drawQuotes() {
    var head = '<thead><tr><th>项目</th><th>单位</th>' + P.quotes.map(function (q) { return '<th colspan="3">' + esc(q.name) + '</th>'; }).join('') + '</tr><tr><th></th><th></th>' + P.quotes.map(function () { return '<th>量</th><th>单价</th><th>合价</th>'; }).join('') + '</tr></thead>';
    var body = P.items.map(function (it) { return '<tr><td>' + esc(it.name) + '</td><td>' + esc(it.unitName) + '</td>' + P.quotes.map(function (q) { var l = q.lines[it.id]; if (!l) return '<td colspan="3" class="miss">漏项</td>';
      var s = R.r2(l.qty * l.unit), bad = l.amount != null && Math.abs(l.amount - s) > 0.5; return '<td class="num">' + l.qty + '</td><td class="num">' + l.unit + '</td><td class="num' + (bad ? ' bad' : '') + '">' + (bad ? '写 ' + yuan(l.amount) + ' / 算 ' : '') + yuan(s) + '</td>'; }).join('') + '</tr>'; }).join('');
    var foot = '<tfoot><tr><th colspan="2">复算合计 / 报价写的</th>' + Q.map(function (x) { return '<td colspan="3" class="num' + (x.totalDiff ? ' bad' : '') + '">' + yuan(x.computed) + ' / ' + yuan(x.declared) + '</td>'; }).join('') + '</tr></tfoot>';
    $('#quotes').innerHTML = head + '<tbody>' + body + '</tbody>' + foot;
    $('#q-find').innerHTML = Q.map(function (x) { var L = []; if (x.missing.length) L.push('漏项：' + x.missing.join('、')); x.mismatch.forEach(function (m) { L.push(m); }); if (x.totalDiff) L.push('报价写的合计比复算' + (x.totalDiff < 0 ? '少 ' : '多 ') + yuan(Math.abs(x.totalDiff)) + ' 元');
      return '<div class="find"><b>' + esc(x.name) + '</b>' + (L.length ? '<ul>' + L.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '<p>没发现问题</p>') + '</div>'; }).join('') + '<p class="tiny">最便宜的一家（' + esc(Q.slice().sort(function (a, b) { return a.computed - b.computed; })[0].name) + '）恰好漏了项，补齐后再比价。</p>';
    $('#pick').innerHTML = Q.map(function (x) { return '<option value="' + x.id + '"' + (x.id === st.pick ? ' selected' : '') + '>' + esc(x.name) + '（复算 ' + yuan(x.computed) + ' 元）</option>'; }).join('');
  }
  function drawP() { var o = { workMPa: +$('#p-work').value, startMPa: +$('#p-start').value, after1hMPa: +$('#p-1h').value, stage2StartMPa: +$('#p-s2').value, after2hMPa: +$('#p-2h').value, noLeak: $('#p-leak').checked };
    var r = R.judgePlastic(o);
    $('#p-out').innerHTML = (r.testMPa ? '<p>试验压力应为 <b>' + r.testMPa + ' MPa</b>；第二段 1.15 倍工作压力约 <b>' + r.stage2MPa + ' MPa</b></p>' : '') + '<ul class="judge">' + r.items.map(function (i) { return '<li class="' + (i.ok ? 'ok' : 'no') + '"><span aria-hidden="true">' + (i.ok ? '✓' : '✗') + '</span> ' + esc(i.name) + '：' + esc(i.why) + '</li>'; }).join('') + '</ul><p class="verdict ' + (r.ok ? 'ok' : 'no') + '">' + (r.ok ? '这份记录符合条文要求' : '这份记录不符合，别封槽') + '</p>'; }
  function all() { var g = drawStages(); drawPay(g); drawChg(); }
  $('#stages').addEventListener('change', function (e) { var c = e.target.closest('input[data-id]'); if (!c) return; if (c.checked) st.checks[c.dataset.id] = 1; else delete st.checks[c.dataset.id];
    // 取消勾选时，后面阶段的勾选保留，但会被锁住，不会被算作通过
    save(); all(); });
  $('#chg').addEventListener('change', function (e) { var c = e.target.closest('.sg'); if (!c) return; st.changes[+c.dataset.i].signed = c.checked; save(); drawChg(); });
  $('#chg').addEventListener('click', function (e) { var b = e.target.closest('.del'); if (!b) return; st.changes.splice(+b.dataset.i, 1); save(); drawChg(); });
  $('#c-add').addEventListener('click', function () { var t = $('#c-text').value.trim(), a = parseFloat($('#c-amt').value); if (!t || !isFinite(a)) { $('#c-msg').textContent = '内容和金额都要填，金额是数字'; return; }
    st.changes.push({ id: 'u' + Date.now(), text: t, amount: a, signed: $('#c-signed').checked }); save(); drawChg(); $('#c-text').value = ''; $('#c-amt').value = ''; $('#c-msg').textContent = '加了一条：' + t; });
  $('#cap').value = String(st.cap); $('#cap').addEventListener('change', function () { st.cap = +this.value; save(); drawChg(); });
  $('#pick').addEventListener('change', function () { st.pick = this.value; save(); all(); });
  $('#p-form').addEventListener('input', drawP); $('#p-form').addEventListener('change', drawP);
  $('#b-json').addEventListener('click', function () { var g = R.gates(P.stages, st.checks); var out = { exportedAt: new Date().toISOString(), note: '示例数据为虚构', project: P.project, gates: g, checks: st.checks, quote: st.pick, contract: contract(), changes: st.changes, changeSummary: R.changeSummary(contract(), st.changes, st.cap), payments: R.payments(contract(), P.payPlan, g) };
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' })); a.download = 'reno-handover.json'; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 300); });
  $('#b-print').addEventListener('click', function () { window.print(); });
  $('#b-reset').addEventListener('click', function () { if (confirm('清掉勾选和变更，恢复示例？')) { st = fresh(); save(); $('#cap').value = '5'; drawQuotes(); all(); } });
  drawQuotes(); all(); drawP();
})();
