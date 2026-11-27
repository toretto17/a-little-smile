/* Photo-gallery journey. Actual photos and music are supplied in content.js. */
'use strict';
window.SmileGallery = (() => {
  let session = null;
  let youtubeReady = null;
  function loadYouTube() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (youtubeReady) return youtubeReady;
    youtubeReady = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      const timeout = setTimeout(() => reject(new Error('Player unavailable')), 12000);
      window.onYouTubeIframeAPIReady = () => {
        clearTimeout(timeout);
        if (typeof previous === 'function') previous();
        resolve(window.YT);
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => { clearTimeout(timeout); reject(new Error('Player unavailable')); };
      document.head.append(script);
    }).catch(error => { youtubeReady = null; throw error; });
    return youtubeReady;
  }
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
    if (session.player) session.player.destroy();
    if (session.playerBox) session.playerBox.remove();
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
    if (config.youtube && !config.audioSrc) {
      current.youtube = loadYouTube().catch(() => null);
      return;
    }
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
    const collection = element('div', undefined, 'gallery-collection');
    parent.append(collection);
    let followReveal = true;
    const stopFollowing = () => { followReveal = false; };
    collection.addEventListener('wheel', stopFollowing, { passive: true });
    collection.addEventListener('touchstart', stopFollowing, { passive: true });
    let preloaded = null, cleanPlayerTap = () => {};
    function preload(indexToLoad) {
      const photo = config.photos[indexToLoad];
      if (!photo) return null;
      const nextImage = element('img'); nextImage.src = photo.src;
      if (typeof nextImage.decode === 'function') nextImage.decode().catch(() => {});
      return nextImage;
    }
    function schedule() {
      if (disposed || !started || document.hidden || timer !== null) return;
      deadline = performance.now() + remaining;
      timer = setTimeout(advance, remaining);
    }
    function pauseSlides() {
      if (timer !== null) {
        clearTimeout(timer); timer = null;
        remaining = Math.max(0, deadline - performance.now());
      }
    }
    function display() {
      const photo = config.photos[index];
      const card = element('figure', undefined, 'gallery-card');
      const backdrop = element('img', undefined, 'gallery-backdrop');
      backdrop.src = photo.src; backdrop.alt = ''; backdrop.setAttribute('aria-hidden', 'true');
      const image = element('img', undefined, 'gallery-photo is-arriving');
      image.src = photo.src; image.alt = photo.alt || 'A moment we wanted to keep';
      const frame = element('div', undefined, 'gallery-card-image');
      frame.append(backdrop, image); card.append(frame);
      if (photo.caption) card.append(element('figcaption', photo.caption, 'gallery-caption'));
      collection.append(card);
      if (index > 0 && followReveal && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animFrame = requestAnimationFrame(() => {
          if (!disposed && typeof card.scrollIntoView === 'function') card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }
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
        pauseSlides();
        if (current?.player) current.player.pauseVideo();
        if (current?.context?.state === 'running') current.context.suspend().catch(() => {});
      } else {
        if (current?.player) { current.player.playVideo(); return; }
        if (current?.context?.state === 'suspended') current.context.resume().catch(() => {});
        schedule();
      }
    }
    async function startOfficialPlayer() {
      const box = element('div', undefined, 'gallery-song');
      const host = element('div');
      box.setAttribute('aria-hidden', 'true');
      const hint = element('p', '', 'gallery-music-hint');
      hint.setAttribute('role', 'status');
      box.append(host); parent.append(hint, box);
      const retryMusic = () => { if (!started && !disposed && current?.player) current.player.playVideo(); };
      parent.addEventListener('click', retryMusic);
      cleanPlayerTap = () => parent.removeEventListener('click', retryMusic);
      if (current) current.playerBox = box;
      const YT = await (current?.youtube || loadYouTube().catch(() => null));
      if (disposed || current?.stopped) return;
      let failed = false;
      const fallback = () => {
        if (failed || disposed) return;
        failed = true;
        hint.textContent = 'The song couldn’t load here. You can still enjoy the photos.';
        started = true; schedule();
      };
      if (!YT) { fallback(); return; }
      try {
        current.player = new YT.Player(host, {
          width: '360', height: '203', videoId: config.youtube.videoId,
          playerVars: { playsinline: 1, controls: 0, rel: 0, start: Math.floor(config.youtube.startSeconds), origin: window.location.origin },
          events: {
            onReady: event => {
              if (disposed) return;
              const frame = event.target.getIframe?.();
              if (frame) { frame.tabIndex = -1; frame.setAttribute('aria-hidden', 'true'); }
              event.target.seekTo(config.youtube.startSeconds, true);
              event.target.playVideo();
            },
            onStateChange: event => {
              if (disposed) return;
              if (event.data === 1) {
                hint.textContent = '';
                started = true; schedule();
              } else if (event.data === 2 || event.data === 3) pauseSlides();
            },
            onAutoplayBlocked: () => { if (!disposed) hint.textContent = 'Tap a photo to start the music.'; },
            onError: () => { if (!disposed) fallback(); }
          }
        });
      } catch (_) { fallback(); }
    }
    async function begin() {
      const firstImage = current?.images?.[0] || preload(0);
      const [buffer] = await Promise.all([
        current?.buffer || Promise.resolve(null),
        typeof firstImage?.decode === 'function' ? firstImage.decode().catch(() => {}) : Promise.resolve()
      ]);
      if (disposed || current?.stopped) return;
      if (config.youtube && !config.audioSrc) {
        display();
        await startOfficialPlayer();
        return;
      }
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
      cleanPlayerTap();
      preloaded = null;
      collection.removeEventListener('wheel', stopFollowing);
      collection.removeEventListener('touchstart', stopFollowing);
      if (!completed) stop();
    };
  }
  return { prepare, show, stop };
})();
