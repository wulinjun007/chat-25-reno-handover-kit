/* 本文件中的房屋、公司、金额全部是本站虚构的演示数据（对话里只给了「成都云栖苑 90㎡、预算约 16.5 万」这个虚构案例的轮廓，附件拿不到）。 付款比例为建议值。 */
var PROJECT = {
 "note": "本文件中的房屋、公司、金额全部是本站虚构的演示数据（对话里只给了「成都云栖苑 90㎡、预算约 16.5 万」这个虚构案例的轮廓，附件拿不到）。",
 "project": {
  "name": "虚构住宅「云栖苑」两室一厅（示例）",
  "area": 90,
  "built": 2012,
  "budget": 165000,
  "budgetSrc": "来源：用户 Grok 对话，未独立核验"
 },
 "stages": [
  {
   "id": "s1",
   "name": "需求与启动",
   "items": [
    {
     "id": "s1a",
     "who": "owner",
     "text": "需求按 A（必须）/ B（想要）/ C（可省）分级写下来",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s1b",
     "who": "owner",
     "text": "拍下原始房况（墙面、地面、水电表位置）存档",
     "src": "本站建议"
    },
    {
     "id": "s1c",
     "who": "pro",
     "text": "老房（示例为 2012 年）拆改前由专业人员判断哪些墙不能动",
     "src": "来源：用户 Grok 对话，未独立核验"
    }
   ]
  },
  {
   "id": "s2",
   "name": "规划与预算",
   "items": [
    {
     "id": "s2a",
     "who": "owner",
     "text": "预算留出不可预见费（建议值 5%–10%）",
     "src": "建议值"
    },
    {
     "id": "s2b",
     "who": "owner",
     "text": "确认设计图、水电点位图都有版本日期",
     "src": "本站建议"
    }
   ]
  },
  {
   "id": "s3",
   "name": "报价比较与签约",
   "items": [
    {
     "id": "s3a",
     "who": "owner",
     "text": "每家报价都按「项目 / 单位 / 工程量 / 单价 / 合价」五列，逐行复算合价",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s3b",
     "who": "owner",
     "text": "对比漏项：别家有、这家没有的项目逐条问清",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s3c",
     "who": "owner",
     "text": "合同写明增项上限、付款与验收节点绑定、尾款 / 质保金",
     "src": "来源：用户 Grok 对话，未独立核验"
    }
   ]
  },
  {
   "id": "s4",
   "name": "水电隐蔽验收（封槽前）",
   "items": [
    {
     "id": "s4a",
     "who": "owner",
     "text": "看压力表读数，按 GB 50242-2002 第 4.2.1 条核对（本站「水压试验记录判定」可代算）",
     "src": "GB 50242-2002 第 4.2.1 条"
    },
    {
     "id": "s4b",
     "who": "owner",
     "text": "用相位检测仪测插座接线（零火地是否正确）",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s4c",
     "who": "owner",
     "text": "拍照 / 录像留存管线走向，再封槽",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s4d",
     "who": "pro",
     "text": "绝缘电阻精确测量",
     "src": "来源：用户 Grok 对话，未独立核验"
    }
   ]
  },
  {
   "id": "s5",
   "name": "防水验收（贴砖前）",
   "items": [
    {
     "id": "s5a",
     "who": "owner",
     "text": "闭水试验后到楼下查看有无渗水（时长按合同 / 当地规定）",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s5b",
     "who": "pro",
     "text": "防水涂层厚度检测",
     "src": "来源：用户 Grok 对话，未独立核验"
    }
   ]
  },
  {
   "id": "s6",
   "name": "竣工验收与交接",
   "items": [
    {
     "id": "s6a",
     "who": "owner",
     "text": "空鼓锤敲击墙地砖，记下空鼓位置",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s6b",
     "who": "owner",
     "text": "全屋通水通电，逐个开关、龙头、地漏试一遍",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s6c",
     "who": "owner",
     "text": "交接资料齐全：图纸、隐蔽工程照片、保修卡、材料合格证",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s6d",
     "who": "pro",
     "text": "室内空气质量检测（有资质的机构）",
     "src": "来源：用户 Grok 对话，未独立核验"
    },
    {
     "id": "s6e",
     "who": "pro",
     "text": "涉及结构改动时的结构安全评估",
     "src": "来源：用户 Grok 对话，未独立核验"
    }
   ]
  }
 ],
 "items": [
  {
   "id": "q01",
   "name": "拆除与垃圾清运",
   "unitName": "项"
  },
  {
   "id": "q02",
   "name": "水路改造",
   "unitName": "米"
  },
  {
   "id": "q03",
   "name": "电路改造",
   "unitName": "米"
  },
  {
   "id": "q04",
   "name": "卫生间防水",
   "unitName": "㎡"
  },
  {
   "id": "q05",
   "name": "墙地砖铺贴",
   "unitName": "㎡"
  },
  {
   "id": "q06",
   "name": "墙面基层与乳胶漆",
   "unitName": "㎡"
  },
  {
   "id": "q07",
   "name": "吊顶",
   "unitName": "㎡"
  },
  {
   "id": "q08",
   "name": "成品保护",
   "unitName": "项"
  },
  {
   "id": "q09",
   "name": "管理费",
   "unitName": "项"
  }
 ],
 "quotes": [
  {
   "id": "A",
   "name": "示例公司甲",
   "declaredTotal": 50370,
   "lines": {
    "q01": {
     "qty": 1,
     "unit": 3500
    },
    "q02": {
     "qty": 60,
     "unit": 95
    },
    "q03": {
     "qty": 220,
     "unit": 48
    },
    "q04": {
     "qty": 22,
     "unit": 120
    },
    "q05": {
     "qty": 85,
     "unit": 110
    },
    "q06": {
     "qty": 260,
     "unit": 38
    },
    "q07": {
     "qty": 18,
     "unit": 180
    },
    "q08": {
     "qty": 1,
     "unit": 1500
    },
    "q09": {
     "qty": 1,
     "unit": 4000
    }
   }
  },
  {
   "id": "B",
   "name": "示例公司乙",
   "declaredTotal": 41865,
   "lines": {
    "q01": {
     "qty": 1,
     "unit": 3000
    },
    "q02": {
     "qty": 60,
     "unit": 88
    },
    "q03": {
     "qty": 220,
     "unit": 45,
     "amount": 9000
    },
    "q05": {
     "qty": 85,
     "unit": 105
    },
    "q06": {
     "qty": 260,
     "unit": 35
    },
    "q07": {
     "qty": 18,
     "unit": 170
    },
    "q09": {
     "qty": 1,
     "unit": 3500
    }
   }
  },
  {
   "id": "C",
   "name": "示例公司丙",
   "declaredTotal": 56455,
   "lines": {
    "q01": {
     "qty": 1,
     "unit": 4000
    },
    "q02": {
     "qty": 60,
     "unit": 150
    },
    "q03": {
     "qty": 220,
     "unit": 50
    },
    "q04": {
     "qty": 22,
     "unit": 130
    },
    "q05": {
     "qty": 85,
     "unit": 115
    },
    "q06": {
     "qty": 260,
     "unit": 40
    },
    "q07": {
     "qty": 18,
     "unit": 190
    },
    "q08": {
     "qty": 1,
     "unit": 1800
    },
    "q09": {
     "qty": 1,
     "unit": 4200
    }
   }
  }
 ],
 "changes": [
  {
   "id": "c1",
   "text": "厨房加 2 个插座（示例）",
   "amount": 360,
   "signed": true
  },
  {
   "id": "c2",
   "text": "卫生间地砖换防滑款（示例）",
   "amount": 1700,
   "signed": true
  },
  {
   "id": "c3",
   "text": "阳台加做吊柜（示例，未签字）",
   "amount": 2800,
   "signed": false
  }
 ],
 "payPlan": [
  {
   "label": "开工款",
   "pct": 30,
   "stage": "s3"
  },
  {
   "label": "水电验收后",
   "pct": 30,
   "stage": "s4"
  },
  {
   "label": "防水 / 泥木完成后",
   "pct": 30,
   "stage": "s5"
  },
  {
   "label": "竣工验收后",
   "pct": 5,
   "stage": "s6"
  },
  {
   "label": "质保金（保修期满）",
   "pct": 5,
   "stage": "s6",
   "afterWarranty": true
  }
 ]
};
if (typeof window !== 'undefined') window.PROJECT = PROJECT;
if (typeof module !== 'undefined') module.exports = PROJECT;
