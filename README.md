<div align="center">
  <a href="https://github.com/gvastethecreator/vscode-quick-diff"><img src="media/icon.png" alt="Quick Diff" width="256" /></a>

# Quick Diff

**Compare selections, files, and clipboard text in VS Code's native diff editor.**

<p align="center">
  <a href="https://github.com/gvastethecreator/vscode-quick-diff/releases"><img alt="Release" src="https://shieldcn.dev/github/gvastethecreator/vscode-quick-diff/release.png?size=xs&color=111111" /></a>
  <a href="https://github.com/gvastethecreator/vscode-quick-diff/releases/latest"><img alt="Download VSIX" src="https://shieldcn.dev/badge/download-vsix-abcde3.png?size=xs&logo=ri%3ATbBrandVscode&color=111111" /></a>
  <a href="LICENSE"><img alt="MIT license" src="https://shieldcn.dev/github/license/gvastethecreator/vscode-quick-diff.png?variant=secondary&color=111111&size=xs" /></a>
  <a href="https://github.com/gvastethecreator/vscode-quick-diff"><img alt="GitHub" src="https://shieldcn.dev/badge/github-111.png?size=xs&logo=github" /></a>
  <a href="https://github.com/gvastethecreator/vscode-quick-diff/actions/workflows/ci.yml"><img alt="CI status" src="https://shieldcn.dev/github/ci/gvastethecreator/vscode-quick-diff.png?workflow=ci.yml&branch=main&variant=secondary&color=111111&size=xs" /></a>
</p>
</div>

<img src="media/preview.png" alt="Quick Diff comparing an example TypeScript file with clipboard text" width="100%" />

## Highlights

- Compare a selection or complete buffer with clipboard text.
- Save a selection as the left side of a later comparison.
- Compare any two open text files.
- Use immutable in-memory documents with no temporary files or custom diff UI.

## Install

Quick Diff is not on the VS Code Marketplace. Install it from the GitHub release:

1. Download `quick-diff.vsix` from the [latest release](https://github.com/gvastethecreator/vscode-quick-diff/releases/latest).
2. In VS Code, run **Extensions: Install from VSIX...** from the Command Palette and choose the file. From a terminal, run `code --install-extension quick-diff.vsix` in the download folder.

## Use

Open the Command Palette and run a **Quick Diff** command. **Compare Selection with Clipboard** is also available from the editor context menu.

Compared text stays in memory and is cleared when the extension deactivates. Quick Diff has no telemetry, network calls, persistence, clipboard watcher, or filesystem writes. It supports desktop, web, virtual, restricted, and remote workspaces on VS Code 1.134 or newer.

More details: [product contract](docs/PDR.md) · [compatibility](docs/compatibility.md) · [development](docs/development.md)

---

<p align="center">
  <a href="https://github.com/sponsors/gvastethecreator"><img src="https://shieldcn.dev/badge/support%20this-project.png?size=xs&amp;logo=ri%3APiHeartFill&amp;logoColor=b85a90&amp;brand=github&amp;mode=dark&color=111111"></a>
  <a href="https://github.com/gvastethecreator/vscode-quick-diff/stargazers"><img alt="GitHub stars" src="https://shieldcn.dev/github/stars/gvastethecreator/vscode-quick-diff.png?variant=secondary&color=111111&size=xs" /></a>
  <a href="https://github.com/gvastethecreator"><img src="https://shieldcn.dev/badge/follow%20me-/gvastethecreator.png?size=xs&amp;logo=github&amp;brand=github&amp;mode=dark&color=111111"></a>
  <a href="https://x.com/gvastebb"><img src="https://shieldcn.dev/x/follow/gvastebb.png?size=xs&color=111111&mode=dark"></a>
</p>
