// Copyright (c) 2026 Lucas Van De Weerd. MIT.
const wallpapers = ['clouds', 'teal'];
// Glass setup costs seconds of CPU on a phone, so touch-only, Save-Data and low-core devices
// start with opaque controls; the status-bar switch still turns glass on and is remembered.
export function lightDevice() {
  return (
    matchMedia('(hover: none)').matches ||
    Boolean(navigator.connection?.saveData) ||
    (navigator.hardwareConcurrency || 8) < 4
  );
}
export function loadAppearance() {
  try {
    // Version 3 is the single Win98 look; older saved themes no longer exist.
    if (localStorage.getItem('qrer-ui-version') !== '3') {
      localStorage.setItem('qrer-ui-version', '3');
      localStorage.removeItem('qrer-appearance');
    }
    const saved = localStorage.getItem('qrer-wallpaper');
    const glass = localStorage.getItem('qrer-glass');
    return {
      wallpaper: wallpapers.includes(saved) ? saved : 'clouds',
      glass: glass === null ? !lightDevice() : glass !== 'false',
    };
  } catch {
    return { wallpaper: 'clouds', glass: !lightDevice() };
  }
}
export function saveAppearance(preferences) {
  document.documentElement.dataset.wallpaper = preferences.wallpaper;
  document.getElementById('glassToggle').checked = preferences.glass;
  try {
    localStorage.setItem('qrer-wallpaper', preferences.wallpaper);
    localStorage.setItem('qrer-glass', String(preferences.glass));
  } catch {
    /* Rendering and generation work without persistent storage. */
  }
}
