WF.undo = (function () {
  "use strict";

  const UNDO_STORAGE_KEY = "wf_checklist_undo_stack";
  const REDO_STORAGE_KEY = "wf_checklist_redo_stack";
  const MAX_ENTRIES = 10;
  const UNDO_EVENT = "wf:undo-changed";

  // Validates and normalizes a raw stack read from storage (never trust persisted data)
  function sanitizeStack(raw) {
    if (!Array.isArray(raw)) return [];

    const clean = [];
    for (const entry of raw) {
      if (!entry || !Number.isSafeInteger(entry.index) || !Array.isArray(entry.changes)) continue;

      // "previous" is the checked state to restore when the entry is applied (undo or redo)
      const changes = entry.changes
        .filter((c) => c && typeof c.uniqueName === "string" && c.uniqueName.length > 0 && typeof c.previous === "boolean")
        .map((c) => ({ uniqueName: c.uniqueName, previous: c.previous }));

      if (changes.length > 0) clean.push({ index: entry.index, changes });
    }

    clean.sort((a, b) => a.index - b.index);
    return clean.slice(-MAX_ENTRIES);
  }

  // Parses a serialized stack, falling back to an empty stack on any failure
  function parseStack(raw, label) {
    try {
      return raw ? sanitizeStack(JSON.parse(raw)) : [];
    } catch (err) {
      WF.logs.AddLog(`${label} stack could not be read, starting empty`, "error", err);
      return [];
    }
  }

  function loadStack(key, label) {
    try {
      return parseStack(localStorage.getItem(key), label);
    } catch (err) {
      WF.logs.AddLog(`${label} stack could not be loaded, starting empty`, "error", err);
      return [];
    }
  }

  let undoStack = loadStack(UNDO_STORAGE_KEY, "Undo");
  let redoStack = loadStack(REDO_STORAGE_KEY, "Redo");

  function notify() {
    window.dispatchEvent(new CustomEvent(UNDO_EVENT));
  }

  function writeStack(key, stack, label) {
    try {
      localStorage.setItem(key, JSON.stringify(stack));
    } catch (err) {
      WF.logs.AddLog(`${label} stack could not be saved`, "error", err);
    }
  }

  // Persists both stacks, then notifies listeners (UI buttons)
  function persist() {
    writeStack(UNDO_STORAGE_KEY, undoStack, "Undo");
    writeStack(REDO_STORAGE_KEY, redoStack, "Redo");
    notify();
  }

  // Appends an entry to a stack, enforcing the MAX_ENTRIES cap (oldest entries are dropped)
  function pushEntry(stack, changes) {
    const index = stack.length > 0 ? stack[stack.length - 1].index + 1 : 1;
    stack.push({ index, changes });

    while (stack.length > MAX_ENTRIES) stack.shift();
  }

  function record(uniqueNames, newState) {
    try {
      if (!Array.isArray(uniqueNames) || typeof newState !== "boolean") return false;

      const progress = WF.storage.load() || {};
      const seen = new Set();
      const changes = [];

      for (const name of uniqueNames) {
        if (typeof name !== "string" || name.length === 0 || seen.has(name)) continue;
        seen.add(name);

        const previous = !!progress[name];
        if (previous !== newState) changes.push({ uniqueName: name, previous });
      }

      if (changes.length === 0) return false;

      pushEntry(undoStack, changes);

      // A new user action invalidates the redo history (standard undo/redo semantics)
      redoStack = [];

      persist();
      return true;
    } catch (err) {
      WF.logs.AddLog("Undo record failed", "error", err);
      return false;
    }
  }

  // Applies an entry to the stored progress and returns the inverse changes
  // (the current values that were overwritten), so the action can be reversed.
  function applyEntry(entry) {
    const validNames = new Set(WF.data.map((item) => item.item_name));
    const progress = WF.storage.load() || {};
    const next = { ...progress };
    const inverse = [];

    for (const { uniqueName, previous } of entry.changes) {
      if (!validNames.has(uniqueName)) continue;
      inverse.push({ uniqueName, previous: !!progress[uniqueName] });
      next[uniqueName] = previous;
    }

    if (inverse.length > 0) WF.storage.save(next);
    return inverse;
  }

  // Pops the latest entry of "source", applies it, and pushes its inverse onto "target"
  function transfer(source, target) {
    const entry = source[source.length - 1];
    if (!entry) return 0;

    const inverse = applyEntry(entry);

    source.pop();
    if (inverse.length > 0) pushEntry(target, inverse);

    persist();
    return inverse.length;
  }

  // Reverts the latest action and moves it onto the redo stack
  function undoLast() {
    return transfer(undoStack, redoStack);
  }

  // Re-applies the latest undone action and moves it back onto the undo stack
  function redoLast() {
    return transfer(redoStack, undoStack);
  }

  function describeEntry(stack) {
    const entry = stack[stack.length - 1];
    if (!entry) return null;

    return {
      count: entry.changes.length,
      restoreTo: entry.changes[0].previous,
      uniqueNames: entry.changes.map((change) => change.uniqueName),
    };
  }

  const peek = () => describeEntry(undoStack);
  const peekRedo = () => describeEntry(redoStack);

  function clear() {
    undoStack = [];
    redoStack = [];

    for (const key of [UNDO_STORAGE_KEY, REDO_STORAGE_KEY]) {
      try {
        localStorage.removeItem(key);
      } catch (err) {
        WF.logs.AddLog("Undo/redo stack could not be cleared", "error", err);
      }
    }
    notify();
  }

  const size = () => undoStack.length;
  const redoSize = () => redoStack.length;

  // Keeps stacks in sync across browser tabs
  window.addEventListener("storage", (event) => {
    const isClearAll = event.key === null;
    if (!isClearAll && event.key !== UNDO_STORAGE_KEY && event.key !== REDO_STORAGE_KEY) return;

    if (isClearAll || event.key === UNDO_STORAGE_KEY) {
      undoStack = isClearAll ? [] : parseStack(event.newValue, "Undo (other tab)");
    }
    if (isClearAll || event.key === REDO_STORAGE_KEY) {
      redoStack = isClearAll ? [] : parseStack(event.newValue, "Redo (other tab)");
    }
    notify();
  });

  return { record, undoLast, redoLast, clear, size, redoSize, peek, peekRedo };
})();