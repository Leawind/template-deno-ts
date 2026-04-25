# Template Deno.ts Project

A Deno TypeScript library template for publishing to both [JSR](https://jsr.io) and [NPM](https://npmjs.com) registries.

## Features

- 🦕 **Deno-first**: Built with Deno, published everywhere
- 📦 **Dual publishing**: Publish to JSR and NPM from a single codebase
- 🔧 **TypeScript native**: Full TypeScript support with Deno's built-in type checking
- 🧪 **Testing**: Built-in test runner with doc test support
- 🎨 **Code quality**: Configured formatting (`deno fmt`) and linting (`deno lint`)
- 📋 **ESM & CJS**: Build outputs both ES Modules and CommonJS formats for NPM
- 🚀 **CI/CD**: Automated testing and publishing via GitHub Actions

## Prerequisites

- [Deno 2.x](https://deno.land/#installation)

## Development

### Tasks

| Command                 | Description                            |
| ----------------------- | -------------------------------------- |
| `deno task test`        | Run tests with doc tests enabled       |
| `deno task check`       | Type-check source and test files       |
| `deno task verify`      | Full verification (fmt, lint, test)    |
| `deno task build-npm`   | Build NPM package to `dist/npm/`       |
| `deno task prepare-jsr` | Verify and dry-run JSR publish         |
| `deno task prepare-npm` | Verify, build, and dry-run NPM publish |
| `deno task prepare`     | Full prepare for both JSR and NPM      |

### Code Formatting

```bash
deno fmt
```

### Linting

```bash
deno lint
```

## Publishing

### Publish to JSR

```bash
deno publish
```

### Publish to NPM

```bash
deno task build-npm
cd dist/npm && npm publish
```

## Build Configuration

The project uses [`@deno/dnt`](https://deno.land/x/dnt) to transform Deno code into Node.js-compatible packages. The build configuration in `scripts/build-npm.ts` outputs:

- **ESM** format in `dist/npm/esm/`
- **CommonJS** format in `dist/npm/script/`
- TypeScript declarations with source maps

## CI/CD

This project uses GitHub Actions for automated testing and publishing.

### Test Workflow

Triggered on pushes to `main` and pull requests. Runs:

- Format checking (`deno fmt --check`)
- Type checking (`deno task check`)
- Tests (`deno task test`)
- Dry run publish to JSR and NPM

See [.github/workflows/test.yaml](.github/workflows/test.yaml)

### Publish Workflow

Triggered on version tags (`v*`) or manual dispatch. Automatically publishes to:

- [JSR](https://jsr.io) - using `deno publish`
- [NPM](https://npmjs.com) - builds with `dnt` and publishes

See [.github/workflows/publish.yaml](.github/workflows/publish.yaml)
