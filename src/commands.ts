export const COMMANDS = {
  compareSelectionWithClipboard: "diffThis.compareSelectionWithClipboard",
  useSelectionAsLeft: "diffThis.useSelectionAsLeft",
  compareSelectionWithLeft: "diffThis.compareSelectionWithLeft",
  compareFileWithClipboard: "diffThis.compareFileWithClipboard",
  compareOpenFiles: "diffThis.compareOpenFiles",
  compareVisibleEditors: "diffThis.compareVisibleEditors",
  inspectLeft: "diffThis.inspectLeft",
  clearLeft: "diffThis.clearLeft",
  swapSides: "diffThis.swapSides",
  toggleTemporary: "diffThis.toggleTemporary",
  closeTemporary: "diffThis.closeTemporary",
} as const;

export type DiffThisCommand = keyof typeof COMMANDS;

export const COMMAND_ACTIONS: Readonly<Record<(typeof COMMANDS)[DiffThisCommand], DiffThisCommand>> = {
  [COMMANDS.compareSelectionWithClipboard]: "compareSelectionWithClipboard",
  [COMMANDS.useSelectionAsLeft]: "useSelectionAsLeft",
  [COMMANDS.compareSelectionWithLeft]: "compareSelectionWithLeft",
  [COMMANDS.compareFileWithClipboard]: "compareFileWithClipboard",
  [COMMANDS.compareOpenFiles]: "compareOpenFiles",
  [COMMANDS.compareVisibleEditors]: "compareVisibleEditors",
  [COMMANDS.inspectLeft]: "inspectLeft",
  [COMMANDS.clearLeft]: "clearLeft",
  [COMMANDS.swapSides]: "swapSides",
  [COMMANDS.toggleTemporary]: "toggleTemporary",
  [COMMANDS.closeTemporary]: "closeTemporary",
};
