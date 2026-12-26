import * as vscode from "vscode";
import { DiffThisController } from "./editor.ts";

let controller: DiffThisController | undefined;

export function activate(context: vscode.ExtensionContext): void {
  controller = new DiffThisController(context);
}

export function deactivate(): void {
  controller?.dispose();
  controller = undefined;
}
