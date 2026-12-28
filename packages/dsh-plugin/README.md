# MolecularRAG for DeepSeek Harness

[中文说明](README.zh.md)

Ask questions about PDFs and EPUBs in your [MolecularRAG library](https://molecularrag.com).
The plugin connects Harness to the hosted service and adds a study skill for finding
passages, checking figures, and citing printed pages or EPUB sections.

## Install

With DeepSeek Harness and pnpm installed, run this command for the Web profile.

```sh
dsh plugin --profile web add "github:molecularrag/molecularrag#path:/packages/dsh-plugin"
```

Restart `dsh web`. Open **Plugins → MolecularRAG → Connect MolecularRAG** and authorize
your account in the browser. If you have already added a custom MCP server named
`molecularrag`, disable that duplicate before enabling the plugin.

Try “Which books are on my shelf?” Then ask “In the second chapter of [title], find
the main definition and cite the printed page or EPUB section.”

## What is shared

Harness manages sign-in and stores the OAuth grant. The plugin registers
`https://molecularrag.com/mcp/directory` and loads tools on demand. Requests go to
MolecularRAG and retrieved material enters the conversation with your configured
model provider. Use a trusted profile. Never paste passwords or tokens into chat.

The skill asks for a description and a link when available if the viewer cannot confirm
that a figure opened. Embedded interactive views depend on client support.
Only upload material you are entitled to share. Some service actions incur charges.
Check the [price](https://molecularrag.com/pricing) before confirming a quote.

Sign out on the plugin page before removing the package.

```sh
dsh plugin --profile web remove @molecularrag/dsh-plugin
```

[Privacy](https://molecularrag.com/privacy?lang=en) · [Terms](https://molecularrag.com/terms?lang=en) · [Support](https://molecularrag.com/support?lang=en) · [Plugin license](LICENSE)

## Release checks

From the source directory, run `node --test plugin.test.js`. For a new release, align the
package version with the [Claude plugin](https://github.com/molecularrag/molecularrag-claude-plugin)
and run `node sync.mjs /path/to/claude-plugin` against its verified release directory.
Repeat with `--check` to compare the skill, icon and license byte for byte.
