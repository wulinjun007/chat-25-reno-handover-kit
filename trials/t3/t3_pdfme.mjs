// t3 试跑 pdfme/pdfme：用本站 data/project.js 的 6 个阶段，生成一份「节点验收签字单」PDF（A4，一阶段一页）。
// 用法：cd trials/t3 && npm i @pdfme/generator @pdfme/common @pdfme/schemas && node t3_pdfme.mjs
import { generate } from '@pdfme/generator';
import { text, line } from '@pdfme/schemas';
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const P = require('../../data/project.js');
const fontPath = process.env.CJK_FONT;
const font = { cjk: { data: fs.readFileSync(fontPath), fallback: true } };
const template = { basePdf: { width: 210, height: 297, padding: [15, 15, 15, 15] }, schemas: [[
  { name: 'title', type: 'text', position: { x: 15, y: 15 }, width: 180, height: 12, fontSize: 18, fontName: 'cjk' },
  { name: 'meta', type: 'text', position: { x: 15, y: 29 }, width: 180, height: 8, fontSize: 10, fontName: 'cjk' },
  { name: 'items', type: 'text', position: { x: 15, y: 42 }, width: 180, height: 190, fontSize: 11, lineHeight: 1.6, fontName: 'cjk' },
  { name: 'sign', type: 'text', position: { x: 15, y: 245 }, width: 180, height: 30, fontSize: 11, lineHeight: 1.8, fontName: 'cjk' } ]] };
const inputs = P.stages.map((s, i) => ({ title: '节点验收签字单 · 第 ' + (i + 1) + ' 阶段：' + s.name, meta: P.project.name + '（示例数据为虚构）',
  items: s.items.map((it, k) => (k + 1) + '. [' + (it.who === 'owner' ? '业主可核对' : '需专业判断') + '] ' + it.text + '　□ 通过　□ 不通过').join('\n'),
  sign: '业主签字：__________　施工方签字：__________　日期：__________\n需专业判断事项附检测机构 / 专业人员记录编号：__________' }));
const pdf = await generate({ template, inputs, options: { font }, plugins: { text, line } });
fs.writeFileSync(new URL('./t3_pdfme_out.pdf', import.meta.url), pdf);
const out = { pages: inputs.length, bytes: pdf.length, font: fontPath.split('/').pop(), pdfme: JSON.parse(fs.readFileSync(new URL('./node_modules/@pdfme/generator/package.json', import.meta.url))).version };
fs.writeFileSync(new URL('../t3_pdfme_result.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(JSON.stringify(out));
