# 在 DeepSeek Harness 中使用 MolecularRAG

[English](README.md)

在对话中搜索自己 [MolecularRAG 书库](https://molecularrag.com)里的 PDF 和 EPUB。
插件可以帮助你查找原文、核对插图，并标注纸质书页码或 EPUB 章节。

## 安装和连接

安装 DeepSeek Harness 和 pnpm 后，运行以下命令将插件添加到 Web 配置中。

```sh
dsh plugin --profile web add "github:molecularrag/molecularrag#path:/packages/dsh-plugin"
```

重启 `dsh web`，打开**插件 → MolecularRAG → 连接 MolecularRAG**，并在浏览器中授权。
如果已手动配置名为 `molecularrag` 的 MCP 服务器，请先停用该配置，避免重复连接。

可以先问“我的书库里有哪些书？”，再问“请在《书名》第二章中找到核心定义，注明印刷页码或 EPUB 章节。”

## 数据与费用

Harness 负责 OAuth 授权并保存凭据。插件按需加载工具，通过
`https://molecularrag.com/mcp/directory` 向 MolecularRAG 发送请求。
检索到的内容会进入对话，并发送给你配置的模型提供商。请使用可信的配置，切勿在对话中粘贴密码或令牌。

内嵌互动视图取决于客户端支持。如果无法确认插图已打开，助手会用文字描述，并在有链接时提供链接。
请只上传有权分享的资料。部分操作需要付费，请先查看[价格](https://molecularrag.com/pricing)，再确认报价。

如需卸载，请先在插件页面退出账号，再运行以下命令。

```sh
dsh plugin --profile web remove @molecularrag/dsh-plugin
```

[隐私政策](https://molecularrag.com/privacy) · [服务条款](https://molecularrag.com/terms) · [支持](https://molecularrag.com/support) · [插件许可](LICENSE)
