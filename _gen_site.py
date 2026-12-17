# -*- coding: utf-8 -*-
import sys, json, os, re
sys.path.insert(0, '/workspace/chat-sites/_shared2526')
from common import *
NA = 'GitHub 未识别（NOASSERTION），读仓库 LICENSE 原文'
for k in ['OpenSignLabs/OpenSign', 'nocodb/nocodb', 'odoo/odoo', 'bpmn-io/bpmn-js', 'mattermost-community/focalboard']: LIC_NOTE[k] = NA
ROOT = '/workspace/chat-sites/25-reno-handover-kit'
REPOS = [
 ('pdfme/pdfme', 32, 26, 14, 10, '实测通过', '用模板 + 数据生成 PDF，可做节点签字单', 't3：生成 6 页「节点验收签字单」'),
 ('bpmn-io/bpmn-js', 30, 24, 16, 7, '实测通过', '在网页里查看 / 编辑 BPMN 流程图', 't3：6 任务 6 网关 19 连线，导入 0 警告'),
 ('docusealco/docuseal', 32, 22, 14, 6, '实测受限', '开源电子签字，签完生成审计记录', '服务端应用，需要部署数据库等，未在本机运行'),
 ('OpenSignLabs/OpenSign', 30, 22, 14, 5, '源码或文档可见', '开源电子签字', '同上，备选'),
 ('opf/openproject', 26, 22, 16, 7, '源码或文档可见', '项目管理：工作包、甘特图、里程碑', '多人协作版的进度记录'),
 ('kanboard/kanboard', 22, 22, 14, 10, '源码或文档可见', '极简看板', '小项目进度足够'),
 ('makeplane/plane', 22, 22, 14, 6, '源码或文档可见', '项目 / 任务管理', ''),
 ('appsmithorg/appsmith', 20, 22, 12, 9, '源码或文档可见', '低代码内部工具', '快速做表单 + 表格'),
 ('Leantime/leantime', 20, 22, 14, 6, '源码或文档可见', '面向非专业人员的项目管理', ''),
 ('nocodb/nocodb', 22, 22, 12, 5, '源码或文档可见', '把数据库当表格用', '报价清单协作'),
 ('frappe/erpnext', 18, 22, 14, 7, '源码或文档可见', 'ERP（含项目、采购）', '装修公司侧'),
 ('odoo/odoo', 16, 22, 14, 6, '源码或文档可见', 'ERP（含项目、报价）', ''),
 ('Dolibarr/dolibarr', 18, 20, 12, 7, '源码或文档可见', '中小企业 ERP / 报价单', ''),
 ('wekan/wekan', 16, 20, 12, 9, '源码或文档可见', '看板', ''),
 ('IfcOpenShell/IfcOpenShell', 18, 18, 12, 8, '源码或文档可见', 'BIM（IFC）读写', '户型与工程量的结构化来源'),
 ('jgraph/drawio', 16, 18, 10, 9, '源码或文档可见', '画流程图 / 平面示意', ''),
 ('mattermost-community/focalboard', 14, 20, 12, 3, '源码或文档可见', '看板', '最近提交 2025-06'),
 ('ThatOpen/engine_web-ifc', 14, 16, 10, 8, '源码或文档可见', '浏览器里解析 IFC', ''),
 ('xeokit/xeokit-sdk', 14, 16, 10, 5, '源码或文档可见', '网页 BIM 查看器', 'AGPL'),
]
P = dict(bg='#fbfaf7', ink='#1e1d1b', ink2='#4a4740', accent='#a8472a', soft='#e6e1d8', soft2='#55524b', ok='#4a6a4d', warn='#8a6a00', font='PingFang SC, Noto Sans CJK SC, sans-serif', stroke=3)
rs = rows(REPOS)
os.makedirs(ROOT + '/media/repos', exist_ok=True)
for x in rs: open(ROOT + '/media/repos/%02d.svg' % x['rank'], 'w').write(repo_svg(x, P))
open(ROOT + '/media/branches.svg', 'w').write(branches_svg('一个验收节点的三条分支', dict(start='施工方说「可以封槽 / 贴砖了」',
  normal=['业主项全部核对', '专业项拿到签字记录', '双方签节点单', '付该节点款项'],
  timeout=['约不到专业检测', '暂停下一道工序', '书面记录延期原因', '工期顺延写进变更单'],
  back=['读数或检查不合格', '退回本阶段整改', '整改后重新验收', '记录问题和照片']), P))
json.dump(rs, open(ROOT + '/samples/ranked-repos.json', 'w'), ensure_ascii=False, indent=1)
json.dump({k: RAW[k] for k in [r[0] for r in REPOS]}, open(ROOT + '/samples/raw-info.json', 'w'), ensure_ascii=False, indent=1)
def J(p):
    try: return json.load(open(ROOT + '/trials/' + p))
    except Exception: return None
pm = J('t3_pdfme_result.json'); bp = J('t3_bpmn_result.json')
t1 = J('t1_result.json'); t1l = J('t1_live_result.json'); t5 = J('t5_result.json'); t5l = J('t5_live_result.json')
top3 = []
if pm: top3.append('1. **pdfme/pdfme — 实测通过**。命令：cd trials/t3 && npm i @pdfme/generator @pdfme/common @pdfme/schemas && CJK_FONT=<一个中文 OTF/TTF 字体> node t3_pdfme.mjs。用本站 6 个阶段生成「节点验收签字单」：%d 页、%d 字节，pdfme %s。第一次用系统自带的 .ttc 字体集合报错，改成从中取出思源黑体简体单个字体（%s）后成功。' % (pm['pages'], pm['bytes'], pm['pdfme'], pm['font']))
if bp: top3.append('2. **bpmn-io/bpmn-js — 实测通过**。命令：cd trials/t3 && npm i bpmn-js playwright-core && node t3_bpmn.mjs。把 6 阶段闸门写成 BPMN 2.0（每阶段后接「验收通过？」网关，不通过退回本阶段），在 Chromium 里导入：%d 个任务、%d 个网关、%d 条连线，导入警告 %d 个、脚本错误 %d 个，bpmn-js %s。导出的图见下方。' % (bp['tasks'], bp['gateways'], bp['flows'], bp['importWarnings'], bp['pageErrors'], bp['bpmnJs']))
top3.append('3. **docusealco/docuseal — 实测受限**。原因：它是要部署的服务端应用（官方 README 给的是 Docker 方式），本站不在这台机器上部署和对外暴露服务。可复制命令（在你自己的电脑上）：docker run --name docuseal -p 3000:3000 -v.:/data docuseal/docuseal（README 原文写法），然后打开 http://localhost:3000 。许可 AGPL-3.0。')
md = open(ROOT + '/_content.md').read()
rounds = ''
if os.path.exists(ROOT + '/iterations/ROUND_LOG.md'):
    rl = open(ROOT + '/iterations/ROUND_LOG.md').read()
    rounds = '\n'.join('- ' + m.group(1) + '：' + m.group(2) for m in re.finditer(r'## (R\d)｜[^\n]*\n\n- 问题：([^\n]+)', rl))
V = ['| 检查 | 结果 | 记录 |', '|---|---|---|']
if t1: V.append('| t1 核心单元 + 页面端到端（本地 Chromium） | %d/%d | trials/t1_result.json |' % (t1['passed'], t1['total']))
if t1l: V.append('| t1 页面端到端（线上 GitHub Pages） | %d/%d | trials/t1_live_result.json |' % (t1l['passed'], t1l['total']))
V.append('| t3 Top 3 实测 | pdfme 实测通过 / bpmn-js 实测通过 / DocuSeal 实测受限 | trials/t3_pdfme_result.json、trials/t3_bpmn_result.json |')
for nm, t in (('本地', t5), ('线上', t5l)):
    if t: V.append('| t5 页面检查（%s）：axe WCAG 2.1 AA 违规 %s；390px 横向溢出 %s；脚本错误 %s；对外请求 %s | %s | trials/t5_%sresult.json |' % (nm, t['axeViolations'], t['overflow'], t['pageErrors'], t['external'], '通过' if t['pass'] else '未通过', 'live_' if nm == '线上' else ''))
if os.path.exists(ROOT + '/trials/head_check.txt'):
    hc = [l for l in open(ROOT + '/trials/head_check.txt').read().split('\n') if l.strip()]
    V.append('| curl HEAD 全部文件 | %d/%d 返回 200 | trials/head_check.txt |' % (sum(1 for l in hc if l.startswith('200 ')), len(hc)))
md = md.replace('{{REPOS_TABLE}}', table_md(rs)).replace('{{TOP3}}', '\n'.join(top3)).replace('{{ROUNDS}}', rounds or '（进行中）').replace('{{VERIFY}}', '\n'.join(V))
open(ROOT + '/report.md', 'w').write(md)
body = md2html(md.split('\n', 2)[2])
body = re.sub(r'<h2>10 验证 ?</h2>', '<h2 id="verify">10 验证</h2>', body)
body = re.sub(r'<h2>(\d\d) ', lambda m: '<h2 id="s%s">%s ' % (m.group(1), m.group(1)), body)
body = body.replace('<img alt="三分支图" src="media/branches.svg" />', '<figure class="fig"><img alt="三分支图：正常、超时、人工退回" src="media/branches.svg" width="680" height="470" loading="lazy"><figcaption>一个验收节点的三条分支（SVG 示意图）</figcaption></figure>')
figs = ''.join('<figure><img src="media/repos/%02d.svg" alt="%s 评分卡" width="560" height="260" loading="lazy"></figure>' % (x['rank'], esc(x['name'])) for x in rs)
body = body.replace('<h3>Top 3 实测</h3>', '<figure class="fig"><img alt="bpmn-js 导出的 6 阶段闸门流程图" src="media/stage-gate-bpmn.svg" width="1600" height="200" loading="lazy"><figcaption>t3：bpmn-js 导出的流程图（不通过退回本阶段）</figcaption></figure><details class="rcards"><summary>展开 %d 张仓库评分卡（SVG）</summary><div class="rgrid">%s</div></details><h3>Top 3 实测</h3>' % (len(rs), figs))
doc = open(ROOT + '/_shell.html').read().replace('{{TOOL}}', open(ROOT + '/_tool.html').read()).replace('{{BODY}}', body)
open(ROOT + '/index.html', 'w').write(doc)
print('ok', len(doc), [(x['name'], x['score']) for x in rs[:4]])
