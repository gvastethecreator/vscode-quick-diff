# Changelog

## [0.1.3] - 2026-12-25

- Renamed the extension from Quick Diff (`quick-diff`) to Diff This (`diff-this`).
- Lowered minimum VS Code compatibility (`engines.vscode` and `@types/vscode`) from `^1.134.0` to `^1.90.0` so Diff This installs on older VS Code releases and VS Code-based editors (Cursor, Windsurf, VSCodium).
- Matched temporary diff tabs by their snapshot URIs in addition to object reference so closing and swapping temporary comparisons work reliably on VS Code 1.90+.

## [0.1.2] - 2026-12-25

- Changed Marketplace category from `Other` to `Visualization`, updated README installation instructions, and fixed the MIT license badge link for Marketplace pages.
- Patched vulnerable development dependencies (`@azure/msal-node`, `koa`, `minimatch`, `parse5`, `semver`) and updated GitHub Actions workflows; packaged extension runtime code is unchanged.

## [0.1.1] - 2026-10-26

- Refreshed README screenshots from the packaged extension running in stable VS Code.
- Fixed: the editor context menu command no longer fails with an arguments error.
- Fixed: Escape closes the temporary diff only when the diff editor has focus and no selection, widget, or snippet is active.
- Fixed: closed diff tabs release their snapshots at once, so the snapshot limit no longer blocks new comparisons.
- Fixed: swapping a temporary comparison keeps it in the same editor group.
- Compare Visible Editors captures exactly two distinct whole text buffers, including unsaved edits. Only active plain text tabs in visible groups are eligible. Columns determine left and right; more than two candidates require an explicit two-document choice. Inspect Left Capture shows its origin label, UTF-8 size and capture time. Clear Left Capture releases it. Swap Comparison Sides operates only on a comparison whose snapshots belong to Diff This.

## 0.1.0 — 2026-09-02

- Added five native diff workflows for selections, clipboard text, in-memory buffers, and open text documents.
- Added bounded, expiring, memory-only virtual snapshots with content-independent URIs.
- Added exact multi-selection handling, safe labels, language propagation, and large-source safeguards.
- Added desktop, browser, minimum-version, packaged-VSIX, performance, media, and archive inspection gates.
- Replaced placeholder media with a transparent Imagegen icon and a real packaged-extension runtime preview.
