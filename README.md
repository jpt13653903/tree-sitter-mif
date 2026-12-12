# tree-sitter-mif

[![CI][ci]](https://github.com/jpt13653903/tree-sitter-mif/actions/workflows/ci.yml)

Altera Memory Initialisation File (MIF) parser for syntax highlighting.

## Setup Process

When using [tree-sitter-manager] configure as follows:

```lua
require("tree-sitter-manager").setup({
    ensure_installed = {
        -- ...
        'mif',
        -- ...
    },
    languages = {
        mif = {
            install_info = {
                url              = 'https://github.com/jpt13653903/tree-sitter-mif',
                revision         = 'master',
                queries          = 'queries',
                use_repo_queries = true,
            },
        },
    },
})
```

## Building

- Follow the instructions [here][ts-docs] to setup your development environment.
- Run `npm install --save-dev tree-sitter-cli`
- Add `node_modules/.bin` to your environment path
- Run `tree-sitter generate`
- Run `tree-sitter test`

[ci]: https://img.shields.io/github/actions/workflow/status/jpt13653903/tree-sitter-mif/ci.yml?logo=github&label=CI
[ts-docs]: https://tree-sitter.github.io/tree-sitter/creating-parsers#getting-started
[tree-sitter-manager]: https://github.com/romus204/tree-sitter-manager.nvim

