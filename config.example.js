/**
 * 配置示例（仅供参考，非必需）
 *
 * 本项目是单文件零依赖应用，不需要构建，也不需要引入本文件。
 * 这里集中说明各类可配置项的位置和含义，方便二次开发。
 */

// 1) 地图 Key —— 通过页面右上角「地图 Key」按钮设置，保存在 localStorage。
//    不要在源码里硬编码 Key，也不要把它提交到版本库。
// const TMAP_KEY = localStorage.getItem('wb_mapping_tmap_key') || '';

// 2) 内置数据集 —— 直接编辑 index.html 中的 RAW 常量。
// const RAW = { meta: { generated_at: '2026-11-20' }, companies: [...] };

// 3) 概念词 → 赛道同义词扩展（搜索用），位于 index.html 的 CONCEPT_ALIASES。
// 例：把「互联网公司」映射到「电商零售 / 社交内容 / 游戏娱乐 / …」
// const CONCEPT_ALIASES = { '互联网公司': ['电商零售', '社交内容', ...] };

// 4) 行政区近似边界框（点击地点时高亮并放大到约 80% 视野），位于 AREA_BOXES。
// 格式：'城市|行政区' -> { district: [south, west, north, east], label: '...' }
// const AREA_BOXES = { '上海|嘉定区': { district: [31.25,121.20,31.42,121.38], label: '嘉定区（近似边界）' } };

// 5) 留言快速核验的证据索引，位于 EVIDENCE_INDEX。
// 联网核实后可按「地点关键词 -> 证据 + 结论」补充条目。

// 6) localStorage 存储键一览
// const STORE_KEYS = {
//   comments:        'wb_mapping_comments_v1',
//   addedCompanies:  'wb_mapping_added_v1',
//   tasks:           'wb_mapping_tasks_v1',
//   tmapKey:         'wb_mapping_tmap_key'
// };

// 7) 若要接入真正的多人共享 / 自动联网核验，需要后端服务替换 localStorage 与证据索引。
//    前端入口集中在：loadComments/saveComments、loadJSON/saveTasks、runQuickVerify。
