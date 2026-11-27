/* Photo-gallery journey. Actual photos and music are supplied in content.js. */
'use strict';
window.SmileGallery = (() => {
  let session = null;
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function stop() {
    if (!session) return;
    session.stopped = true;
    session.abort.abort();
    if (session.source) { try { session.source.stop(); } catch (_) {} }
    if (session.context) session.context.close().catch(() => {});
    session = null;
  }
  function prepare(config) {
    stop();
    const current = { stopped: false, abort: new AbortController(), source: null, context: null };
    session = current;
    current.images = config.photos.slice(0, 2).map(photo => {
      const image = element('img'); image.src = photo.src;
      if (typeof image.decode === 'function') image.decode().catch(() => {});
      return image;
    });
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!config.audioSrc || !Context) return;
    try {
      // Resume directly from Aage badhein's click; the song starts after the messages.
      current.context = new Context();
      current.context.resume().catch(() => {});
      current.buffer = fetch(config.audioSrc, { signal: current.abort.signal })
        .then(response => { if (!response.ok) throw new Error('Audio unavailable'); return response.arrayBuffer(); })
        .then(data => current.stopped ? null : current.context.decodeAudioData(data))
        .catch(() => null);
    } catch (_) { current.buffer = Promise.resolve(null); }
  }
  function show(parent, config, onComplete) {
    const current = session;
    let disposed = false, index = 0, timer = null, remaining = config.secondsPerPhoto * 1000;
    let deadline = 0, animFrame = null, completed = false, started = false;
    const stage = element('div', undefined, 'gallery-stage');
    const backdrop = element('img', undefined, 'gallery-backdrop');
    backdrop.alt = ''; backdrop.setAttribute('aria-hidden', 'true');
    const image = element('img', undefined, 'gallery-photo');
    const figure = element('figure', undefined, 'gallery-frame');
    const caption = element('figcaption', '', 'gallery-caption');
    figure.append(image, caption); stage.append(backdrop, figure);
    const position = element('p', '', 'gallery-position');
    position.setAttribute('aria-live', 'off');
    parent.append(stage, position);
    let preloaded = null;
    function preload(indexToLoad) {
      const photo = config.photos[indexToLoad];
      if (!photo) return null;
      const nextImage = element('img'); nextImage.src = photo.src;
      if (typeof nextImage.decode === 'function') nextImage.decode().catch(() => {});
      return nextImage;
    }
    function schedule() {
      if (disposed || !started || document.hidden) return;
      deadline = performance.now() + remaining;
      timer = setTimeout(advance, remaining);
    }
    function display() {
      const photo = config.photos[index];
      image.src = photo.src; image.alt = photo.alt || 'A moment we wanted to keep';
      backdrop.src = photo.src;
      caption.textContent = photo.caption || '';
      caption.hidden = !photo.caption;
      position.textContent = `${index + 1} / ${config.photos.length}`;
      image.classList.remove('is-arriving');
      animFrame = requestAnimationFrame(() => { if (!disposed) image.classList.add('is-arriving'); });
      preloaded = preload(index + 1);
    }
    function advance() {
      timer = null;
      if (disposed) return;
      index++;
      if (index >= config.photos.length) { completed = true; stop(); onComplete(); return; }
      remaining = config.secondsPerPhoto * 1000;
      display(); schedule();
    }
    function visibility() {
      if (disposed) return;
      if (document.hidden) {
        if (timer !== null) { clearTimeout(timer); timer = null; remaining = Math.max(0, deadline - performance.now()); }
        if (current?.context?.state === 'running') current.context.suspend().catch(() => {});
      } else {
        if (current?.context?.state === 'suspended') current.context.resume().catch(() => {});
        schedule();
      }
    }
    async function begin() {
      const firstImage = current?.images?.[0] || preload(0);
      const [buffer] = await Promise.all([
        current?.buffer || Promise.resolve(null),
        typeof firstImage?.decode === 'function' ? firstImage.decode().catch(() => {}) : Promise.resolve()
      ]);
      if (disposed || current?.stopped) return;
      if (buffer && current.context) {
        try {
          current.source = current.context.createBufferSource();
          current.source.buffer = buffer;
          current.source.loop = config.photos.length * config.secondsPerPhoto > buffer.duration;
          const volume = current.context.createGain(); volume.gain.value = 0.65;
          current.source.connect(volume); volume.connect(current.context.destination);
          current.source.start();
        } catch (_) { /* The photos remain available without sound. */ }
      }
      started = true;
      if (document.hidden && current?.context?.state === 'running') current.context.suspend().catch(() => {});
      display(); schedule();
    }
    document.addEventListener('visibilitychange', visibility);
    begin();
    return () => {
      disposed = true;
      if (timer !== null) clearTimeout(timer);
      if (animFrame !== null) cancelAnimationFrame(animFrame);
      document.removeEventListener('visibilitychange', visibility);
      preloaded = null;
      if (!completed) stop();
    };
  }
  return { prepare, show, stop };
})();
