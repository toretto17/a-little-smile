 'use strict';
const C = window.SMILE_CONTENT;
const app = document.getElementById('app');
let scene = 0, question = 0, history = [];
let cleanups = [];
function cleanupScene() { cleanups.forEach(cleanup => cleanup()); cleanups = []; }
function el(tag, text, className) { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; }
function button(label, action, primary = false) { const b = el('button', label, primary ? 'primary' : ''); b.type = 'button'; b.addEventListener('click', action); return b; }
function title(parent, eyebrow, heading, body) { parent.append(el('div', eyebrow, 'eyebrow'), el('h1', heading)); if (body) parent.append(el('p', body)); }
function go(next) { history.push({scene, question}); scene = next; render(); }
function next() { go(scene + 1); }
function actions(parent, ...buttons) { const row = el('div', undefined, 'actions'); row.append(...buttons); parent.append(row); }
// Always derive elapsed time from the clock; a suspended tab cannot lose seconds.
function elapsedParts(start, now = Date.now()) {
  const timestamp = Date.parse(start);
  if (!Number.isFinite(timestamp)) return null;
  const total = Math.max(0, Math.floor((now - timestamp) / 1000));
  return { days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
}
function addCounter(parent) {
  if (!C.startedTalkingAt) return;
  const counter = el('div', undefined, 'together-counter');
  counter.setAttribute('role', 'timer');
  counter.setAttribute('aria-live', 'off');
  const values = {};
  ['days', 'hours', 'minutes', 'seconds'].forEach(unit => {
    const cell = el('div', undefined, 'counter-cell');
    values[unit] = el('strong', '00');
    cell.append(values[unit], el('span', unit)); counter.append(cell);
  });
  parent.append(el('p', 'Since our first hello ❤️', 'counter-caption'), counter);
  const update = () => {
    const parts = elapsedParts(C.startedTalkingAt);
    if (!parts) { counter.hidden = true; return; }
    Object.entries(parts).forEach(([unit, value]) => { values[unit].textContent = String(value).padStart(2, '0'); });
  };
  update();
  const interval = setInterval(update, 1000);
  document.addEventListener('visibilitychange', update);
  cleanups.push(() => { clearInterval(interval); document.removeEventListener('visibilitychange', update); });
}
function celebrateYes(response, q, answer) {
  response.replaceChildren(el('span', answer.reaction));
  response.className = 'reaction heart-reaction';
  response.hidden = false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const burst = el('div', undefined, 'heart-burst');
  burst.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 16; i++) {
    const particle = el('span', i % 3 === 0 ? '♡' : '♥', 'heart-particle');
    const angle = i * Math.PI * 2 / 16;
    particle.style.setProperty('--x', `${Math.cos(angle) * (110 + i % 4 * 35)}px`);
    particle.style.setProperty('--y', `${Math.sin(angle) * (100 + i % 5 * 25) - 90}px`);
    particle.style.setProperty('--delay', `${i % 6 * 45}ms`);
    particle.style.setProperty('--turn', `${i % 2 ? 28 : -28}deg`);
    burst.append(particle);
  }
  response.append(burst);
  const removeTimer = setTimeout(() => burst.remove(), 2200);
  cleanups.push(() => { clearTimeout(removeTimer); burst.remove(); });
}
function addFinalAudio(parent, cues) {
  const audio = el('audio');
  audio.preload = 'auto';
  audio.volume = 0.8;
  audio.controls = false;
  audio.hidden = true;
  parent.append(audio);
  let disposed = false;
  let cancelCompletion = () => {};
  function play(key, onFinished) {
    if (disposed || !cues[key]) return;
    cancelCompletion();
    let finish = () => {};
    if (onFinished) {
      let done = false;
      const deadline = setTimeout(() => finish(), 15000);
      finish = () => {
        if (done || disposed) return;
        done = true;
        clearTimeout(deadline);
        audio.removeEventListener('ended', finish);
        audio.removeEventListener('error', finish);
        onFinished();
      };
      audio.addEventListener('ended', finish);
      audio.addEventListener('error', finish);
      cancelCompletion = () => {
        done = true; clearTimeout(deadline);
        audio.removeEventListener('ended', finish);
        audio.removeEventListener('error', finish);
      };
    }
    audio.pause();
    audio.src = cues[key].src;
    audio.currentTime = 0;
    try {
      // Called synchronously from Last question or an answer click.
      const promise = audio.play();
      if (promise && typeof promise.catch === 'function') promise.catch(finish);
    } catch (_) { finish(); }
  }
  const pauseWhenHidden = () => { if (document.hidden) audio.pause(); };
  document.addEventListener('visibilitychange', pauseWhenHidden);
  cleanups.push(() => {
    disposed = true; cancelCompletion();
    audio.pause(); audio.removeAttribute('src'); audio.load();
    document.removeEventListener('visibilitychange', pauseWhenHidden);
  });
  return { play };
}
function celebrateRupees(response, answer) {
  response.replaceChildren(el('h2', answer.winTitle, 'win-title'), el('p', answer.reaction));
  response.className = 'reaction quiz-winner';
  response.hidden = false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rain = el('div', undefined, 'rupee-rain');
  rain.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 32; i++) {
    const note = el('span', '₹', 'rupee-note');
    note.style.setProperty('--left', `${(i * 37) % 100}%`);
    note.style.setProperty('--delay', `${i % 8 * 120}ms`);
    note.style.setProperty('--duration', `${2.6 + i % 5 * 0.3}s`);
    note.style.setProperty('--drift', `${i % 2 ? 65 : -65}px`);
    note.style.setProperty('--spin', `${i % 2 ? 350 : -350}deg`);
    rain.append(note);
  }
  document.body.append(rain);
  const removeTimer = setTimeout(() => rain.remove(), 5200);
  cleanups.push(() => { clearTimeout(removeTimer); rain.remove(); });
}
function addPlayfulNo(choices, yes, response, q) {
  let attempts = 0, lastAttempt = -Infinity, lastPointer = null, finished = false;
  const no = button(q.noLabel || 'No 🙄', event => { event.preventDefault(); escape(event); });
  no.className = 'runaway-no';
  choices.classList.add('playful-choices');
  choices.append(no);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function relocate(point) {
    const area = choices.getBoundingClientRect();
    const rect = no.getBoundingClientRect();
    const yesRect = yes.getBoundingClientRect();
    const maxX = Math.max(0, area.width - rect.width - 8);
    const maxY = Math.max(0, area.height - rect.height - 8);
    let best = { x: 4, y: maxY }, score = -Infinity;
    // Keep the target inside its arena, clear of Yes, and away from the pointer.
    for (let i = 0; i < 35; i++) {
      const x = 4 + Math.random() * Math.max(0, maxX - 4);
      const y = 4 + Math.random() * Math.max(0, maxY - 4);
      const left = area.left + x, top = area.top + y;
      if (left < yesRect.right + 14 && left + rect.width > yesRect.left - 14 && top < yesRect.bottom + 14 && top + rect.height > yesRect.top - 14) continue;
      const distance = point ? Math.hypot(left + rect.width / 2 - point.x, top + rect.height / 2 - point.y) : Math.hypot(x, y);
      if (distance > score) { best = { x, y }; score = distance; }
    }
    no.style.left = `${best.x}px`; no.style.top = `${best.y}px`;
  }
  function escape(event) {
    if (finished || no.hidden) return;
    if (event) event.preventDefault();
    const now = performance.now();
    if (now - lastAttempt < 450) {
      if (!reducedMotion) relocate(lastPointer);
      return;
    }
    lastAttempt = now;
    attempts++;
    response.hidden = false;
    response.textContent = q.taunts[(attempts - 1) % q.taunts.length];
    if (!reducedMotion) relocate(event && Number.isFinite(event.clientX) ? { x: event.clientX, y: event.clientY } : lastPointer);
  }
  no.addEventListener('pointerdown', escape);
  choices.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || no.hidden || finished) return;
    // Ignore synthetic entry caused by moving a button under a stationary cursor.
    if (lastPointer && Math.hypot(lastPointer.x - event.clientX, lastPointer.y - event.clientY) < 2) return;
    lastPointer = { x: event.clientX, y: event.clientY };
    const rect = no.getBoundingClientRect();
    const dx = Math.max(rect.left - event.clientX, 0, event.clientX - rect.right);
    const dy = Math.max(rect.top - event.clientY, 0, event.clientY - rect.bottom);
    if (Math.hypot(dx, dy) < 32) escape(event);
  });
  // No timer or hover-entry handler: scrolling must not trigger the trick.
  const resize = () => {
    if (no.hidden || !attempts) return;
    const area = choices.getBoundingClientRect();
    const rect = no.getBoundingClientRect();
    no.style.left = `${Math.max(4, Math.min(parseFloat(no.style.left) || 4, area.width - rect.width - 8))}px`;
    no.style.top = `${Math.max(4, Math.min(parseFloat(no.style.top) || 4, area.height - rect.height - 8))}px`;
  };
  window.addEventListener('resize', resize);
  cleanups.push(() => window.removeEventListener('resize', resize));
  yes.addEventListener('click', () => { finished = true; no.hidden = true; });
}
function render() {
  cleanupScene();
  if (scene < 6) window.SmileGallery.stop();
  app.replaceChildren();
  document.getElementById('back').hidden = !history.length;
  document.getElementById('skip').hidden = scene >= 4;
  document.getElementById('navigation').hidden = false;
  const wrap = el('section', undefined, scene === 0 ? 'hero' : 'center');
  if (scene === 0) {
    const copy = el('div'); title(copy, 'A very important delivery', `Hey, ${C.name}.`, 'No occasion. No big reason. Bas, a little something to make your day sweeter.');
    actions(copy, button('Let the little messenger in', next, true));
    const photo = el('div', undefined, 'photo'); const image = el('img'); image.src = 'assets/puppy-ask-sq-1200.jpg'; image.alt = 'A golden retriever puppy looking up, ready to deliver your surprise'; image.width = 1200; image.height = 1200;
    photo.append(image, el('p', '“I brought something just for you.”', 'caption')); wrap.append(copy, photo);
  } else if (scene === 1) {
    if (C.questions[question]?.finalRound) {
      wrap.append(el('h1', 'Last question for the day'));
    } else {
      title(wrap, 'Bas do minute, madam', 'A few questions for you.', C.questions.length ? 'A few questions from me. Every answer gets a little love.' : 'Your personal questions are coming soon. For now, the puppy has approved a direct route to the nice bits.');
    }
    if (!C.questions.length) actions(wrap, button('Show me the nice bits', next, true));
    else {
      const q = C.questions[question];
      if (q.finalRound) {
        wrap.classList.add('final-round');
      }
      if (q.showCounter) addCounter(wrap);
      wrap.append(el('p', `${question + 1} of ${C.questions.length}`), el('h2', q.text));
      if (q.subtext) wrap.append(el('p', q.subtext, 'question-subtext'));
      const response = el('div', '', 'reaction'); response.setAttribute('role', 'status'); response.hidden = true;
      const choices = el('div', undefined, 'actions');
      const advance = button(C.questions[question + 1]?.finalRound ? 'Last question 🎤' : question + 1 < C.questions.length ? 'Next little question' : 'Keep going', () => { if(question + 1 < C.questions.length) { history.push({scene, question}); question++; render(); } else next(); }, true); advance.hidden = true;
      const finalAudio = q.finalRound ? addFinalAudio(wrap, q.audio) : null;
      let wonFinal = false;
      if (q.stationaryChoices) choices.classList.add('stationary-choices');
      let followUpTimer = null;
      const cancelFollowUp = () => {
        if (followUpTimer !== null) clearTimeout(followUpTimer);
        followUpTimer = null;
      };
      cleanups.push(cancelFollowUp);
      q.answers.forEach(a => {
        let reactionIndex = 0;
        choices.append(button(a.label, () => {
        cancelFollowUp();
        if (q.finalRound) {
          if (wonFinal) return;
          if (a.winner) {
            wonFinal = true;
            let soundFinished = false, effectsFinished = false;
            const openNextChapter = () => { if (soundFinished && effectsFinished) go(6); };
            finalAudio.play('win', () => { soundFinished = true; openNextChapter(); });
            const celebrationTimer = setTimeout(() => { effectsFinished = true; openNextChapter(); }, 5600);
            cleanups.push(() => clearTimeout(celebrationTimer));
            choices.hidden = true;
            celebrateRupees(response, a);
            advance.hidden = true;
            document.getElementById('navigation').hidden = true;
          } else {
            finalAudio.play('alternate');
            response.textContent = a.reaction;
            response.hidden = false;
          }
          return;
        }
        if (a.stayOnQuestion) {
          response.textContent = a.reactions[reactionIndex % a.reactions.length];
          reactionIndex++;
          response.hidden = false;
          return;
        }
        if (q.playfulNo) {
          choices.hidden = true;
          celebrateYes(response, q, a);
        } else {
          response.textContent = a.reaction; response.hidden = false;
        }
        if (a.followUp) {
          followUpTimer = setTimeout(() => {
            response.append(el('p', a.followUp, 'answer-followup'));
            followUpTimer = null;
          }, a.followUpDelay || 8000);
        }
        advance.hidden = false;
      }, q.playfulNo || (q.stationaryChoices && !a.stayOnQuestion)));
      });
      if (q.playfulNo) addPlayfulNo(choices, choices.firstChild, response, q);
      wrap.append(choices, response, advance);
      if (finalAudio) finalAudio.play('intro');
    }
  } else if (scene === 6) {
    document.getElementById('navigation').hidden = true;
    wrap.classList.add('chapter-teaser');
    wrap.append(el('div', '✦', 'chapter-sparkle'), el('h1', C.gallery.teaser));
    actions(wrap, button(C.gallery.invitation, () => {
      if (!C.gallery.photos.length || (!C.gallery.audioSrc && !C.gallery.youtube)) {
        if (!wrap.querySelector('p')) wrap.append(el('p', 'The photos and music will be added here.'));
        return;
      }
      window.SmileGallery.prepare(C.gallery);
      go(7);
    }, true));
  } else if (scene === 7 || scene === 8) {
    document.getElementById('navigation').hidden = true;
    wrap.classList.add('gallery-introduction');
    if (scene === 7) {
      wrap.append(el('h1', 'I remembered.'), el('p', C.gallery.memory, 'memory-message'));
    } else {
      wrap.append(el('h1', C.gallery.reveal), el('p', C.gallery.revealNote, 'gallery-dedication'));
    }
    const nextChapter = setTimeout(() => go(scene === 7 ? 8 : 9), scene === 7 ? 4500 : 3500);
    cleanups.push(() => clearTimeout(nextChapter));
  } else if (scene === 9) {
    document.getElementById('navigation').hidden = true;
    wrap.classList.add('photo-chapter');
    wrap.append(el('h1', 'A whole gallery, just for you.'));
    cleanups.push(window.SmileGallery.show(wrap, C.gallery, () => {
      const finaleAction = el('div', undefined, 'actions finale-actions');
      finaleAction.append(button(C.finale.button, () => go(10), true));
      wrap.append(finaleAction);
    }));
  } else if (scene === 10) {
    document.getElementById('navigation').hidden = true;
    wrap.classList.add('finale-chapter');
    const flowers = el('div', undefined, 'finale-flowers');
    flowers.setAttribute('aria-hidden', 'true');
    ['🌷', '🌸', '🌼', '🌷'].forEach((flower, index) => {
      const petal = el('span', flower, `finale-flower flower-${index}`);
      flowers.append(petal);
    });
    const letter = el('article', undefined, 'finale-letter');
    const seal = el('div', '💌', 'finale-seal'); seal.setAttribute('aria-hidden', 'true');
    letter.append(seal, el('h1', C.finale.title));
    if (C.finale.message.length) {
      C.finale.message.forEach(paragraph => {
        const text = typeof paragraph === 'string' ? paragraph : paragraph.text;
        const verse = typeof paragraph === 'object' && paragraph.verse;
        letter.append(el('p', text, verse ? 'finale-verse' : undefined));
      });
      letter.append(el('p', `With love, ${C.from}`, 'signature'));
    } else {
      // Local draft only: the finale is not published until his message arrives.
      letter.append(el('p', 'Your message will go here.', 'finale-placeholder'));
    }
    const bunny = el('div', '🐰 🌷', 'finale-bunny'); bunny.setAttribute('aria-hidden', 'true');
    letter.append(bunny); wrap.append(flowers, letter);
  } else if (scene === 2) {
    title(wrap, 'Three small notes', 'A little extra love.', 'Tap a card. There is something waiting on the other side.');
    const cards = el('div', undefined, 'cards'); C.appreciations.forEach(item => { const b = button('', () => { const open = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', String(!open)); b.lastChild.hidden = open; }); b.className = 'card'; b.setAttribute('aria-expanded','false'); const detail = el('p',item.text); detail.hidden = true; b.append(el('span',item.title),el('small','Tap to open'),detail); cards.append(b); }); wrap.append(cards); actions(wrap, button('There is a little more', next, true));
  } else if (scene === 3) {
    title(wrap, 'Beyond this little screen', 'A little time for us.', C.invitation);
    const response = el('p', '', 'reaction'); response.setAttribute('role','status'); response.hidden = true;
    actions(wrap, ...['Something silly', 'A little catch-up', 'Just company'].map(label => button(label, () => { response.hidden = false; response.textContent = `${label} sounds lovely. Tell me when we talk; this page does not send your choice.`; })));
    wrap.append(response); actions(wrap, button('Open my letter', next, true));
  } else if (scene === 4) {
    title(wrap, 'Sealed with a little love', 'This bit is from me.');
    const letter = el('article', undefined, 'letter'); C.letter.forEach(p => letter.append(el('p',p))); letter.append(el('p', `With love, ${C.from}`, 'signature')); wrap.append(letter); actions(wrap,button('A few things to keep', next,true));
  } else {
    title(wrap,'For another ordinary day','Keep a little love here.', 'These notes will be here whenever you feel like opening them.');
    const cards=el('div',undefined,'cards'); const note=el('div'); note.setAttribute('role','status');
    C.envelopes.forEach(item=>cards.append(button(item.title,()=>{note.replaceChildren(el('h2',item.title),el('p',item.text)); note.className='letter';}))); wrap.append(cards,note); actions(wrap,button('Visit the puppy again',()=>{scene=0;question=0;history=[];render();},true));
  }
  app.append(wrap); const heading = app.querySelector('h1'); heading.tabIndex=-1; heading.focus({preventScroll:true}); window.scrollTo(0,0);
}
document.getElementById('back').addEventListener('click',()=>{const previous=history.pop(); if(previous){scene=previous.scene;question=previous.question;render();}});
document.getElementById('skip').addEventListener('click',()=>go(4));
render();
