# 碳云企业碳核算 · 台湾版报告（ISO 14064-1:2018 & GHG Protocol）模板与交互原型

在线访问地址：https://kkpone.github.io/carbon-cloud-tw-report/

## 目录说明

- `index.html`：与碳云企业碳核算报告模块完全一致的交互原型，支持选择台湾版 ISO / GHG / 清册、填写 `twReportExt` 补充信息、字段预览，并在浏览器端实时加载真实 `.docx` 模板渲染并下载。
- `templates/`：对齐碳云 Java `poi-tl` 规范（`{{var}}` / `{{@img}}` / `{{list}}` + `[field]`）的两份繁体中文正式模板：
  - `台灣版_溫室氣體盤查報告書模版_GHG_Protocol.docx`
  - `台灣版_溫室氣體盤查報告書模版_ISO14064.docx`
- `code-changes/`：本次在碳云前端工程（`src/views/enterpriseCarbonAccount2/`）中新增与修改的源码文件。
