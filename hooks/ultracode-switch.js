// Promptgear: presses the UltraCode switch in the Claude app's own menu, as a click of yours would. macOS only.
// Copyright 2026 Andrea Pirazzini. SPDX-License-Identifier: Apache-2.0
//
// Run by Promptgear only after you type /promptgear switch on, and it needs the Accessibility permission for Claude.
// It looks at the Claude app alone, opens the model menu, presses "Ultracode" and closes the menu. Nothing else.
//   osascript -l JavaScript ultracode-switch.js check|on|off
// Answers with one word: ready, on, off, or why it did nothing: no-permission, no-app, not-found, not-moved.
ObjC.import('AppKit')
ObjC.import('ApplicationServices')
ObjC.bindFunction('AXIsProcessTrusted', ['bool', []])
ObjC.bindFunction('AXUIElementCreateApplication', ['id', ['int']])
ObjC.bindFunction('AXUIElementCopyAttributeValue', ['int', ['id', 'id', 'id *']])
ObjC.bindFunction('AXUIElementSetAttributeValue', ['int', ['id', 'id', 'id']])
ObjC.bindFunction('AXUIElementPerformAction', ['int', ['id', 'id']])

// The trigger reads "Model: Opus 5.5 High · Ultracode". Only the first word changes with the language of the app.
const TRIGGER = /^\S{1,12}\s?[:：]\s*(Haiku|Sonnet|Opus|Fable) \d/
const MODEL = /^(Haiku|Sonnet|Opus|Fable) \d/

function get(el, name) {
  const out = Ref()
  return $.AXUIElementCopyAttributeValue(el, $(name), out) === 0 ? out[0] : undefined
}
const str = (el, name) => {
  const v = get(el, name)
  const s = v === undefined ? '' : ObjC.unwrap(v)
  return typeof s === 'string' ? s : ''
}
const name = el => str(el, 'AXTitle') || str(el, 'AXDescription')
function kids(el) {
  const v = get(el, 'AXChildren')
  if (v === undefined) return []
  const out = []
  for (let i = 0, n = Number(v.count); i < n; i++) out.push(v.objectAtIndex(i))
  return out
}
function all(el, role, out = []) {
  const r = str(el, 'AXRole')
  if (r === 'AXMenuBar') return out
  if (r === role) out.push(el)
  else for (const k of kids(el)) all(k, role, out)
  return out
}
const press = el => $.AXUIElementPerformAction(el, $('AXPress')) === 0
function until(ms, f) {
  for (const end = Date.now() + ms; ; delay(0.04)) {
    const v = f()
    if (v || Date.now() > end) return v
  }
}

function run([want]) {
  if (!$.AXIsProcessTrusted()) return 'no-permission'
  const running = $.NSRunningApplication.runningApplicationsWithBundleIdentifier('com.anthropic.claudefordesktop')
  if (!Number(running.count)) return 'no-app'
  const app = $.AXUIElementCreateApplication(running.objectAtIndex(0).processIdentifier)
  // Chromium builds its accessibility tree only when asked to.
  $.AXUIElementSetAttributeValue(app, $('AXManualAccessibility'), $.NSNumber.numberWithBool(true))
  const find = () => all(app, 'AXPopUpButton').filter(b => TRIGGER.test(name(b)))
  const t = until(1500, () => { const f = find(); return f.length ? f : null })
  // Two menus on screen are two chats: never guess which one is meant.
  if (!t || t.length !== 1) return 'not-found'
  if (want === 'check') return 'ready'
  const state = () => (/Ultracode/.test(name(t[0])) ? 'on' : 'off')
  if (state() === want) return want
  const items = () => all(app, 'AXMenuItem')
  // Closing the menu leaves the keyboard on it: give it back to the field you were writing in.
  const focused = get(app, 'AXFocusedUIElement')
  press(t[0])
  try {
    // The effort row is the first one after the models; "Ultracode" is spelled the same in every language.
    const effort = until(1500, () => {
      const l = items()
      const last = l.map(i => MODEL.test(name(i))).lastIndexOf(true)
      return last >= 0 ? l[last + 1] : null
    })
    if (!effort || !press(effort)) return 'not-found'
    const row = until(1500, () => items().find(i => /^Ultracode\b/.test(name(i))))
    if (!row || !press(row)) return 'not-found'
    return until(1500, () => state() === want) ? want : 'not-moved'
  } finally {
    const open = get(t[0], 'AXExpanded')
    if (open !== undefined && ObjC.unwrap(open)) press(t[0])
    if (focused !== undefined) {
      delay(0.15)
      $.AXUIElementSetAttributeValue(focused, $('AXFocused'), $.NSNumber.numberWithBool(true))
    }
  }
}
