# MolecularRAG

Read, search and cite your own PDF and EPUB books from an AI assistant, a terminal or your code.
Answers come with the printed page; figures, tables and formulas stay attached to the text.

This repository holds the public examples and the container image of the `molrag` command line.
The service itself is hosted at [molecularrag.com](https://molecularrag.com).

## Connect an assistant (MCP)

MolecularRAG is a hosted MCP server, so there is nothing to run locally. You sign in to your
account the first time you connect.

```
https://molecularrag.com/mcp/directory
```

```bash
claude mcp add --transport http molecularrag https://molecularrag.com/mcp/directory
codex mcp add molecularrag --url https://molecularrag.com/mcp/directory
gemini extensions install https://github.com/molecularrag/molecularrag
dsh plugin --profile web add 'github:molecularrag/molecularrag#path:/packages/dsh-plugin'
```

Other clients: see [`examples/mcp.json`](examples/mcp.json). Official MCP Registry name:
`com.molecularrag/molecularrag-directory`.

## Use the command line

Create an API key in your [account](https://molecularrag.com/account), then:

```bash
export MOLRAG_API_KEY="mr_live_..."

uvx --from molecularrag-cli molrag usage          # Python, from PyPI
npx @molecularrag/cli usage                       # Node.js, from npm
docker run --rm -e MOLRAG_API_KEY ghcr.io/molecularrag/molecularrag usage
```

To read a file with the image, mount its folder:

```bash
docker run --rm -e MOLRAG_API_KEY -v "$PWD:/work" \
  ghcr.io/molecularrag/molecularrag parse paper.pdf --tier standard --json
```

An EPUB is free to add. A PDF is charged at what reading it costs, and the maximum price is in the
answer that starts the job: see [pricing](https://molecularrag.com/pricing).

## Use it from code

- Python: [`examples/search_shelf.py`](examples/search_shelf.py)
- curl: [`examples/parse.sh`](examples/parse.sh)
- Reference: [API documentation](https://molecularrag.com/docs/api) and
  [OpenAPI schema](https://molecularrag.com/v1/openapi.json)

## Packages

| Where | Name |
|---|---|
| PyPI | [`molecularrag-cli`](https://pypi.org/project/molecularrag-cli/) |
| PyPI, plain name | [`molecularrag`](https://pypi.org/project/molecularrag/) |
| npm | [`@molecularrag/cli`](https://www.npmjs.com/package/@molecularrag/cli) |
| npm, plain name | [`molecularrag`](https://www.npmjs.com/package/molecularrag) |
| Container | `ghcr.io/molecularrag/molecularrag` |
| Claude plugin | [`molecularrag-claude-plugin`](https://github.com/molecularrag/molecularrag-claude-plugin) |
| ChatGPT and Codex plugin | [`molecularrag-chatgpt-plugin`](https://github.com/molecularrag/molecularrag-chatgpt-plugin) |
| DeepSeek Harness plugin | [`@molecularrag/dsh-plugin`](packages/dsh-plugin) · [中文](packages/dsh-plugin/README.zh.md) |

## Help

[molecularrag.com/support](https://molecularrag.com/support) or support@molecularrag.com.

The examples in this repository and the command line are under the MIT license. The MolecularRAG
service, name and logo are not covered by it. The DeepSeek Harness plugin has its
own [license](packages/dsh-plugin/LICENSE).
