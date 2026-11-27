 'use strict';
const C = window.SMILE_CONTENT;
const app = document.getElementById('app');
let scene = 0, question = 0, history = [];
const stages = ['A tiny delivery', 'A little detour', 'Little notes', 'A little invitation', 'Your letter', 'Keep these'];
function el(tag, text, className) { const node = document.createElement(tag); if (text !== undefined) node.textContent = text; if (className) node.className = className; return node; }
function button(label, action, primary = false) { const b = el('button', label, primary ? 'primary' : ''); b.type = 'button'; b.addEventListener('click', action); return b; }
function title(parent, eyebrow, heading, body) { parent.append(el('div', eyebrow, 'eyebrow'), el('h1', heading)); if (body) parent.append(el('p', body)); }
function go(next) { history.push({scene, question}); scene = next; render(); }
function next() { go(scene + 1); }
function actions(parent, ...buttons) { const row = el('div', undefined, 'actions'); row.append(...buttons); parent.append(row); }
function render() {
  app.replaceChildren();
  document.getElementById('back').hidden = !history.length;
  document.getElementById('skip').hidden = scene >= 4;
  document.getElementById('progress').textContent = stages[scene];
  const wrap = el('section', undefined, scene === 0 ? 'hero' : 'center');
  if (scene === 0) {
    const copy = el('div'); title(copy, 'A very important delivery', `Hey, ${C.name}.`, 'No occasion. No big reason. Bas, a little something to make your day sweeter.');
    actions(copy, button('Let the little messenger in', next, true));
    const photo = el('div', undefined, 'photo'); const image = el('img'); image.src = 'assets/puppy-ask-sq-1200.jpg'; image.alt = 'A golden retriever puppy looking up, ready to deliver your surprise'; image.width = 1200; image.height = 1200;
    photo.append(image, el('p', '“I brought something just for you.”', 'caption')); wrap.append(copy, photo);
  } else if (scene === 1) {
    title(wrap, 'Bas do minute, madam', 'A tiny detour to a smile.', C.questions.length ? 'A few questions from me. Every answer gets a little love.' : 'Your personal questions are coming soon. For now, the puppy has approved a direct route to the nice bits.');
    if (!C.questions.length) actions(wrap, button('Show me the nice bits', next, true));
    else {
      const q = C.questions[question]; wrap.append(el('p', `${question + 1} of ${C.questions.length}`), el('h2', q.text));
      const response = el('p', '', 'reaction'); response.setAttribute('role', 'status'); response.hidden = true;
      const choices = el('div', undefined, 'actions');
      const advance = button(question + 1 < C.questions.length ? 'Next little question' : 'Keep going', () => { if(question + 1 < C.questions.length) { history.push({scene, question}); question++; render(); } else next(); }, true); advance.hidden = true;
      q.answers.forEach(a => choices.append(button(a.label, () => { response.textContent = a.reaction; response.hidden = false; advance.hidden = false; })));
      wrap.append(choices, response, advance);
    }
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
document.getElementById('home').addEventListener('click',event=>{event.preventDefault();if(scene!==0)go(0);});
render();
