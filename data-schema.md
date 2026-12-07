# 数据结构与字段口径

应用是单文件结构，全部内置数据写在 `index.html` 的 `RAW` 常量里；用户运行时新增的数据保存在浏览器 `localStorage`。

## 顶层结构

```js
const RAW = {
  meta: { generated_at: '2026-11-20' },  // 快照生成日期
  companies: [ ... ]                     // 公司数组
};
```

## 公司（Company）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 唯一标识，小写英文 / 拼音，如 `shein`、`huawei` |
| `name` | string | 公司中文名 |
| `name_en` | string | 英文名（可选） |
| `business_track` | string | 赛道，如「电商零售」「社交内容」「大模型」 |
| `founded_year` | number/string | 成立年份 |
| `scale` | string | 员工规模，如「10000+」「5101 人」 |
| `valuation` | string | 估值 / 上市情况，如「A股上市 · 601555」 |
| `lists` | string[] | 标签，如「已上市」「独角兽」 |
| `hq` | Location | 总部地点 |
| `offices` | Location[] | 办公地点网络 |

## 地点（Location）

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `city` | string | 城市，如「上海」「深圳」 |
| `district` | string | 行政区，如「番禺区」「龙岗区」；只填区 / 县，街道与园区写进 `address` |
| `address` | string | 详细地址或片区，如「南村镇 · 希音总部园区」 |
| `lat` / `lng` | number | GCJ-02 坐标（腾讯地图体系） |
| `precision` | string | 定位精度：门牌级 / 楼宇级 / 园区级 / 区级近似 / 未知 |
| `status` | enum | `verified` / `pending` / `unconfirmed` |
| `verifiedAt` | string | 核验日期 `YYYY-MM-DD`，未核验可留空 |
| `role` | string | 地点角色：总部 / 研发中心 / 办公室 / 工厂 / 注册主体 |
| `note` | string | 补充说明 |
| `sources` | Source[] | 来源链接数组 |

## 来源（Source）

```js
{ label: '公司官网 · 投资者关系页', url: 'https://…' }
```

`label` 必填；`url` 尽量填可点击链接。至少 1 个来源才可能标为 `verified`。

## 核验状态

| 状态 | 界面标签 | 含义 |
| --- | --- | --- |
| `verified` | 已核验 | 多个公开来源交叉验证，且标注核验日期与来源链接 |
| `pending` | 待复核 | 继承自图谱快照或联网核验候选，尚未做最新复核 |
| `unconfirmed` | 待核实 | 有线索但门牌 / 坐标未确认，或后台建库生成的空白占位 |

## 留言（Comment，localStorage）

```js
{
  id, scope: 'global'|'company', cid, text, author,
  company, createdAt, status, checks: { wechat, xhs, official },
  aiNote, verifiedAt, sources: [...], location: { city, district, address, role, lat, lng }
}
```

- 简洁版只需要 `text`（和公司词条下的 `cid`）；高阶选项才会填 `sources` / `location` / `checks`。
- 发布后启动约 75 秒快速核验，结果写入 `verification` 字段并在卡片上显示。

## 后台任务（Task，localStorage）

```js
{ id, query, startedAt, etaMs, committed, candidates: [...] }
```

后台建库是本地索引匹配（约 5 分钟模拟进度），未命中时生成 `needsEnrichment: true` 的空白占位。

## 地图 Key

- 存储键：`wb_mapping_tmap_key`（浏览器 localStorage）
- 不写入数据文件，不随 JSON 导入导出，不进入版本库。
- 用户自己申请：[腾讯位置服务控制台](https://lbs.qq.com/dev/console/application/mine)，勾选 WebServiceAPI + JavaScript GL。
