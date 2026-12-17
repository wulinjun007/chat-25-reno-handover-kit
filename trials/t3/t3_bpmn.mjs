// t3 试跑 bpmn-io/bpmn-js：把 6 阶段闸门（每阶段后接「验收通过？」网关，不通过退回本阶段）写成 BPMN 2.0 XML，
// 在 Chromium 里用 bpmn-js 查看器导入并导出 SVG，统计元素数。用法：cd trials/t3 && npm i bpmn-js playwright-core && node t3_bpmn.mjs
import { chromium } from 'playwright-core';
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const P = require('../../data/project.js');
const S = P.stages; let proc = '', di = '', x = 20;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
proc += '<startEvent id="start" name="开始"/>'; di += '<bpmndi:BPMNShape bpmnElement="start"><dc:Bounds x="' + x + '" y="102" width="36" height="36"/></bpmndi:BPMNShape>';
let prev = 'start', px = x + 36; x += 80;
S.forEach((s, i) => {
  const t = 't' + i, g = 'g' + i;
  proc += '<task id="' + t + '" name="' + esc(s.name) + '"/><exclusiveGateway id="' + g + '" name="验收通过？"/>';
  proc += '<sequenceFlow id="f' + i + '"' + (i ? ' name="是"' : '') + ' sourceRef="' + prev + '" targetRef="' + t + '"/><sequenceFlow id="b' + i + '" name="否：退回" sourceRef="' + g + '" targetRef="' + t + '"/><sequenceFlow id="m' + i + '" sourceRef="' + t + '" targetRef="' + g + '"/>';
  di += '<bpmndi:BPMNShape bpmnElement="' + t + '"><dc:Bounds x="' + x + '" y="80" width="110" height="80"/></bpmndi:BPMNShape>';
  di += '<bpmndi:BPMNShape bpmnElement="' + g + '" isMarkerVisible="true"><dc:Bounds x="' + (x + 140) + '" y="95" width="50" height="50"/></bpmndi:BPMNShape>';
  di += '<bpmndi:BPMNEdge bpmnElement="f' + i + '"><di:waypoint x="' + px + '" y="120"/><di:waypoint x="' + x + '" y="120"/></bpmndi:BPMNEdge>';
  di += '<bpmndi:BPMNEdge bpmnElement="m' + i + '"><di:waypoint x="' + (x + 110) + '" y="120"/><di:waypoint x="' + (x + 140) + '" y="120"/></bpmndi:BPMNEdge>';
  di += '<bpmndi:BPMNEdge bpmnElement="b' + i + '"><di:waypoint x="' + (x + 165) + '" y="95"/><di:waypoint x="' + (x + 165) + '" y="50"/><di:waypoint x="' + (x + 55) + '" y="50"/><di:waypoint x="' + (x + 55) + '" y="80"/></bpmndi:BPMNEdge>';
  prev = g; px = x + 190; x += 240;
});
proc += '<endEvent id="end" name="交接完成"/><sequenceFlow id="fe" name="是" sourceRef="' + prev + '" targetRef="end"/>';
di += '<bpmndi:BPMNShape bpmnElement="end"><dc:Bounds x="' + x + '" y="102" width="36" height="36"/></bpmndi:BPMNShape><bpmndi:BPMNEdge bpmnElement="fe"><di:waypoint x="' + px + '" y="120"/><di:waypoint x="' + x + '" y="120"/></bpmndi:BPMNEdge>';
const xml = '<?xml version="1.0" encoding="UTF-8"?><definitions xmlns="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="defs" targetNamespace="https://wulinjun007.github.io/chat-25"><process id="reno" isExecutable="false">' + proc + '</process><bpmndi:BPMNDiagram id="d"><bpmndi:BPMNPlane bpmnElement="reno">' + di + '</bpmndi:BPMNPlane></bpmndi:BPMNDiagram></definitions>';
fs.writeFileSync(new URL('./stage-gate.bpmn', import.meta.url), xml);
const lib = fs.readFileSync(new URL('./node_modules/bpmn-js/dist/bpmn-navigated-viewer.production.min.js', import.meta.url), 'utf8');
const b = await chromium.launch({ executablePath: process.env.CHROME }); const p = await b.newPage({ viewport: { width: 1600, height: 400 } });
const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.setContent('<div id="c" style="width:1600px;height:300px"></div>'); await p.addScriptTag({ content: lib });
const res = await p.evaluate(async (xml) => { const v = new BpmnJS({ container: '#c' }); const r = await v.importXML(xml); const reg = v.get('elementRegistry'); const { svg } = await v.saveSVG();
  return { warnings: r.warnings.length, tasks: reg.filter(e => e.type === 'bpmn:Task').length, gateways: reg.filter(e => e.type === 'bpmn:ExclusiveGateway').length, flows: reg.filter(e => e.type === 'bpmn:SequenceFlow').length, svg }; }, xml);
await p.screenshot({ path: new URL('../t3_bpmn.png', import.meta.url).pathname }); await b.close();
fs.writeFileSync(new URL('./stage-gate.svg', import.meta.url), res.svg);
const out = { tasks: res.tasks, gateways: res.gateways, flows: res.flows, importWarnings: res.warnings, pageErrors: errs.length, svgBytes: res.svg.length, bpmnJs: JSON.parse(fs.readFileSync(new URL('./node_modules/bpmn-js/package.json', import.meta.url))).version };
fs.writeFileSync(new URL('../t3_bpmn_result.json', import.meta.url), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out));
