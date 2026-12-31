// bigger-picture uses globalThis as soon as it loads, which Chrome < 71 and Safari < 12.1 do not have
if (typeof globalThis === 'undefined') {
  window.globalThis = window
}
