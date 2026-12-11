// Gemeinsame peppigminze-Leiste (pm-kit.js, als klassisches Script vor den Modulen geladen):
// Rück-Link zum Hub, Ton, Anleitung und Einstellungen – im selben Look wie alle Spiele auf peppigminze.com.
// Im Teich selbst bleibt sie aus; dort übernehmen die HUD-Knöpfe (im selben Stil) Tipp und Pause.

const LAST_VOLUME = 'stillewasser.pmkit.lastVolume';

export function mountBar(api) {
  if (typeof window === 'undefined' || !window.PMKit) return null;
  const on = () => {
    const s = api.settings();
    return s.volume > 0 && (s.sfx || s.ambient);
  };
  return window.PMKit.mount({
    id: 'stillewasser',
    name: 'Stille Wasser',
    theme: {
      bg: '#070a18',
      surface: '#0d1230',
      text: '#f3ead2',
      muted: '#8d93ad',
      accent: '#ffd27a',
      onAccent: '#070a18',
      line: 'rgba(243, 234, 210, 0.16)',
      lineStrong: 'rgba(255, 210, 122, 0.45)',
      font: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      head: '"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, "Noto Serif", serif',
      radius: 14,
    },
    mode: () => {
      const top = api.top();
      if (top === 'title') return 'home';
      if (top === 'pause') return 'menu';
      return 'off';
    },
    buttons: { home: ['sound', 'info', 'settings'], menu: ['sound', 'info'] },
    sound: {
      get: on,
      set: (want) => {
        const s = api.settings();
        if (want) {
          const last = parseFloat(localStorage.getItem(LAST_VOLUME));
          const bothOff = !s.sfx && !s.ambient; // dann beide wieder einschalten, sonst Auswahl behalten
          api.setSettings({
            volume: s.volume > 0 ? s.volume : last > 0 ? last : 0.7,
            sfx: bothOff ? true : s.sfx,
            ambient: bothOff ? true : s.ambient,
          });
        } else {
          try {
            localStorage.setItem(LAST_VOLUME, String(s.volume));
          } catch (e) {
            // privater Modus: dann eben ohne Merken
          }
          api.setSettings({ volume: 0 });
        }
      },
    },
    settings: () => api.open('settings'),
    info: {
      title: 'So spielst du Stille Wasser',
      intro: 'Hüte den Mond. Du greifst nie direkt an – du wirfst Steine, und wo sich ihre Wellen treffen, entsteht Kraft.',
      sections: [
        {
          h: 'Das Prinzip',
          list: [
            'Schatten kriechen vom Ufer zum Mond und beissen ihm Licht ab. Licht 0 = Lauf vorbei.',
            'Jeder Stein schlägt eine Welle, die jeden Zug um einen Ring wächst.',
            'Wo sich Wellen überlagern, addieren sich ihre Stärken. Ab Stärke 2 entsteht eine Woge: Schaden = Stärke − 1.',
            'Besiegte Schatten senden Todeswellen – so entstehen Ketten.',
          ],
        },
        {
          h: 'Steuerung',
          keys: [
            ['Tippen / Klicken', 'Feld antippen = Vorschau, nochmal = werfen'],
            ['Pfeile / WASD · Enter', 'Feld wählen · werfen'],
            ['1–4', 'Stein wählen'],
            ['Leertaste', 'Zug beenden'],
            ['Z · T · I', 'Rückgängig · Tipp · Absichten an/aus'],
            ['Esc', 'Menü'],
          ],
        },
        {
          h: 'Gut zu wissen',
          p: 'Volle goldene Felder zeigen Wogen beim Zugende, gestrichelte die im nächsten Zug, Pfeile, was die Schatten tun. Nach jedem Teich wartet eine Gabe.',
        },
      ],
      more: { label: 'Ausführliche Anleitung', run: () => api.open('howto') },
    },
  });
}
