# 贡献指南

谢谢你对公司地理 Mapping 台的兴趣。这个项目很小，贡献可以很轻。

## 你可以贡献什么

最有价值的是**地点数据的核验与补全**，其次是功能改进：

1. **核验地点**：发现某条公司地址 / 区 / 坐标过时，找到可靠来源（官网、年报、招聘页、地图 POI），更新 `sources[]`、`status` 和 `verifiedAt`。
2. **新增公司**：补充库里缺失的目标公司，按 `data-schema.md` 的字段填写。
3. **扩充证据索引**：`index.html` 中的 `EVIDENCE_INDEX` 可在联网核实后补充常见线索的证据。
4. **功能改进**：搜索、地图、核验流程、UI 交互。
5. **文档与翻译**：改进 README、补充说明。

## 数据贡献的规范

- **每条地点至少 1 个可点击来源链接**；两个以上交叉来源可标 `verified`。
- **不要凭记忆填写**：地址、区、坐标必须来自可验证来源。
- **保留精度字段**：`precision` 取值如「门牌级 / 楼宇级 / 园区级 / 区级近似」。
- **坐标使用 GCJ-02**（腾讯地图体系）；来源若为 WGS-84 请转换后标注。
- **不确定就标 `unconfirmed`** 并写清楚 `note`，不要用 `verified` 冒充。
- **街道 / 园区粒度的信息写在 `address` 里**，行政区字段只填区 / 县。

## 提交流程

1. Fork 仓库，创建分支：`git checkout -b feat/your-change`。
2. 修改文件。应用是单文件 `index.html`，改完直接用浏览器打开验证。
3. 提交：`git commit -m "feat: 补充 XX 公司上海办公室核验"`。
4. Push 并开 Pull Request，说明改了哪些公司 / 功能、依据是什么。

## 本地开发

无需构建工具：

```bash
git clone https://github.com/annnuie/HeadHunter-ToolBox.git
cd HeadHunter-ToolBox
open index.html
```

调试建议：

- 用浏览器的开发者工具查看 `RAW` / `COMPANIES` / `ROWS` / `COMMENTS` 等全局变量。
- 数据结构改动同步更新 `data-schema.md`。
- 修改后请检查：搜索、地图、留言、导入导出四条主路径。

## 行为准则

- 尊重数据来源，不要移除他人的来源链接。
- 不提交密钥、令牌或个人隐私信息。
- 对数据有争议时在 Issue 里讨论并附证据，不要静默覆盖。

## 许可

提交即表示你同意贡献内容以 [MIT 许可](LICENSE) 发布。
