# Journal Access Lab

这个目录用于维护一个**可控的 Edge 授权会话**，专门服务：

- 期刊文章全文权限核验
- HTML / PDF 可达性判断
- 后续自动化读取文章页结构

## 当前约定

- 浏览器：`Edge`
- CDP 端口：`9332`
- 独立 profile：`browser_profiles/journal_access_edge`
- 强制直连：`--no-proxy-server`
- 首个启动页：
  - `https://www.nature.com/articles/s41558-025-02527-3`

## 使用方式

### 1. 打开可控 Edge

运行：

- `scripts/Open-JournalEdgeProfile.ps1`

它会：

- 启动独立 Edge profile
- 开启远程调试端口
- 复用已存在的同一 profile 会话

### 2. 手工登录机构授权

第一次使用时，在这个独立 Edge 里完成：

- 学校 / 机构授权
- 期刊平台登录

后续只要这个 profile 保持有效，Codex 就能复用它。

### 3. 查看当前可控页面

运行：

- `scripts/Get-JournalEdgeTargets.ps1`

可以查看当前 CDP 下有哪些标签页。

## 目标

后续对以下任务，优先走这套 profile：

- 核验某篇文章是否真能看全文
- 判断 PDF 是否能直接下载
- 确认文章是摘要级、HTML 级还是 PDF 级

这样以后就不再混淆：

- 默认网页访问结果
- 用户本机 Edge 授权访问结果
