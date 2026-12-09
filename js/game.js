(function () {
  'use strict';

  var STORY = window.STORY;
  var NODES = STORY.NODES;
  var PEOPLE = STORY.PEOPLE;
  var IMAGES = STORY.IMAGES;
  var STORE_KEY = 'stonewall1969.endings';

  var titleScreen = document.getElementById('title-screen');
  var scene = document.getElementById('scene');
  var controls = document.getElementById('controls');
  var form = document.getElementById('start-form');
  var nameInput = document.getElementById('player-name');
  var titleProgress = document.getElementById('title-progress');

  var state = null;
  var history = [];

  /* ---------- Saved endings (localStorage may be unavailable) ---------- */
  function loadEndings() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; }
  }
  function saveEnding(id) {
    var list = loadEndings();
    if (list.indexOf(id) === -1) {
      list.push(id);
      try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
    }
    return list;
  }
  function allEndings() {
    var out = [];
    Object.keys(NODES).forEach(function (k) {
      if (NODES[k].ending) out.push({ id: NODES[k].ending, title: NODES[k].title });
    });
    return out;
  }

  /* ---------- Helpers ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function fill(str) {
    return String(str).replace(/\{name\}/g, state.name);
  }
  function has(flag) { return state.flags.indexOf(flag) !== -1; }
  function visible(item) {
    if (item.if && !has(item.if)) return false;
    if (item.ifNot && has(item.ifNot)) return false;
    return true;
  }
  function addFlag(f) { if (f && !has(f)) state.flags.push(f); }

  function appendParagraphs(parent, list) {
    (list || []).forEach(function (p) {
      var item = typeof p === 'string' ? { t: p } : p;
      if (visible(item)) parent.appendChild(el('p', null, fill(item.t)));
    });
  }
  function appendQuotes(parent, list) {
    (list || []).forEach(function (q) {
      var bq = el('blockquote', 'quote');
      bq.appendChild(el('p', null, '\u201c' + q.t + '\u201d'));
      bq.appendChild(el('footer', null, q.who));
      parent.appendChild(bq);
    });
  }

  /* A picture with its caption, credit and a link to the source page.
     If the image file is missing, the whole figure is removed. */
  function figure(key) {
    var im = IMAGES[key];
    if (!im) return null;
    var fig = el('figure', 'pic');
    var img = el('img');
    img.src = im.src;
    img.alt = im.alt;
    img.loading = 'lazy';
    img.addEventListener('error', function () { fig.remove(); });
    fig.appendChild(img);
    var cap = el('figcaption');
    cap.appendChild(document.createTextNode(im.caption + ' '));
    var credit = el('span', 'credit');
    credit.appendChild(document.createTextNode(im.credit + '. '));
    var a = el('a', null, 'Source');
    a.href = im.url;
    a.target = '_blank';
    a.rel = 'noopener';
    credit.appendChild(a);
    cap.appendChild(credit);
    fig.appendChild(cap);
    return fig;
  }

  function personCard(k) {
    var p = PEOPLE[k];
    var card = el('div', 'person');
    card.appendChild(el('strong', null, p.name));
    card.appendChild(el('span', 'role', p.role));
    card.appendChild(el('p', null, p.bio));
    card.appendChild(el('p', 'night', p.night));
    return card;
  }

  /* ---------- Flow ---------- */
  function snapshot() {
    return JSON.stringify({ node: state.node, friends: state.friends, flags: state.flags, name: state.name });
  }

  function start(name) {
    state = { name: name || 'Alex', node: null, friends: [], flags: [], newFriends: [] };
    history = [];
    titleScreen.hidden = true;
    scene.hidden = false;
    controls.hidden = false;
    go(STORY.START, true);
  }

  function go(id, skipHistory) {
    var node = NODES[id];
    if (!node) { throw new Error('Unknown node: ' + id); }
    if (!skipHistory && state.node) history.push(snapshot());
    state.node = id;
    state.newFriends = [];
    addFlag(node.set);
    (node.meet || []).forEach(function (k) {
      if (state.friends.indexOf(k) === -1) { state.friends.push(k); state.newFriends.push(k); }
    });
    render(node);
  }

  function goBack() {
    if (!history.length) return;
    var s = JSON.parse(history.pop());
    state.node = s.node; state.friends = s.friends; state.flags = s.flags; state.name = s.name;
    state.newFriends = [];
    render(NODES[state.node]);
  }

  function showTitle() {
    state = null; history = [];
    scene.hidden = true; scene.textContent = '';
    controls.hidden = true;
    titleScreen.hidden = false;
    refreshTitleProgress();
    window.scrollTo(0, 0);
    nameInput.focus();
  }

  function refreshTitleProgress() {
    var found = loadEndings().length;
    titleProgress.textContent = found ? 'Endings you have found on this device: ' + found + ' of ' + allEndings().length + '.' : '';
  }

  /* ---------- Rendering ---------- */
  function render(node) {
    scene.textContent = '';
    scene.setAttribute('data-mood', node.mood || 'night');
    var frag = document.createDocumentFragment();

    if (node.ending) {
      renderEnding(frag, node);
    } else {
      renderScene(frag, node);
    }

    scene.appendChild(frag);
    window.scrollTo(0, 0);
    var h = scene.querySelector('h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  function renderScene(root, node) {
    root.appendChild(el('p', 'kicker', node.kicker));
    root.appendChild(el('h2', null, node.heading || node.kicker.split('\u00b7').pop().trim()));

    if (node.image) {
      var pic = figure(node.image);
      if (pic) root.appendChild(pic);
    }

    appendParagraphs(root, node.text);
    appendQuotes(root, node.quotes);
    appendParagraphs(root, node.text2);
    appendQuotes(root, node.quotes2);

    if (state.newFriends.length) {
      var m = el('div', 'meet');
      m.appendChild(el('h3', null, state.newFriends.length > 1 ? 'Who you meet' : 'Who you meet'));
      state.newFriends.forEach(function (k) { m.appendChild(personCard(k)); });
      root.appendChild(m);
    }

    if (node.fact) {
      var f = el('aside', 'fact');
      f.appendChild(el('strong', null, 'History: '));
      f.appendChild(document.createTextNode(node.fact));
      root.appendChild(f);
    }

    var ul = el('ul', 'choices');
    (node.choices || []).filter(visible).forEach(function (c) {
      var li = el('li');
      var b = el('button', null, fill(c.text));
      b.type = 'button';
      b.addEventListener('click', function () {
        addFlag(c.set);
        go(c.next);
      });
      li.appendChild(b);
      ul.appendChild(li);
    });
    root.appendChild(ul);
  }

  function renderRecord(root) {
    // Wording follows the 1969 NYPD complaint reports from the night of the raid.
    var ran = has('ran');
    var charges = ran ? ['Resisting arrest', 'Disorderly conduct'] : ['Disorderly conduct', 'Resisting arrest'];
    var narrative = ran
      ? 'Prisoner named above is accused of the above in that, at the time and place stated, during a period of unrest, accused was ordered to halt and ran from the officer, and when placed under arrest did struggle with the officer.'
      : 'Prisoner named above is accused of the above in that, at the time and place stated, during a period of unrest, accused was ordered to move on and refused, and when placed under arrest did struggle with the officer.';

    var box = el('div', 'record');
    box.appendChild(el('div', 'rec-head', 'City of New York \u00b7 Police Department'));
    box.appendChild(el('h3', null, 'COMPLAINT REPORT'));

    var dl = el('dl');
    function row(k, v) { dl.appendChild(el('dt', null, k)); dl.appendChild(el('dd', null, v)); }
    row('Precinct', '6th');
    row('Date', 'Saturday, June 28, 1969');
    row('Time of arrest', '1:40 a.m.');
    row('Place', '51\u201353 Christopher Street (Stonewall Inn)');
    row('Prisoner', state.name.toUpperCase() + ', 22');
    row('Address', 'Christopher Street, New York, N.Y.');
    box.appendChild(dl);

    box.appendChild(el('div', 'rec-label', 'Charges'));
    var ol = el('ol', 'rec-charges');
    charges.forEach(function (c) { ol.appendChild(el('li', null, c + ' (misdemeanor)')); });
    box.appendChild(ol);

    box.appendChild(el('div', 'rec-label', 'Narrative'));
    box.appendChild(el('p', 'rec-narr', narrative));

    var off = el('p', 'rec-officer');
    off.appendChild(document.createTextNode('Arresting officer: Ptl. '));
    off.appendChild(el('span', 'redact', '\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2588'));
    off.appendChild(document.createTextNode(' 6th Pct.'));
    box.appendChild(off);

    box.appendChild(el('span', 'stamp', 'Invented record for the story. The wording follows real NYPD complaint reports from that night.'));
    root.appendChild(box);
  }
  function renderEnding(root, node) {
    var found = saveEnding(node.ending);

    root.appendChild(el('p', 'ending-banner', 'Ending'));
    root.appendChild(el('h2', null, node.title));

    appendParagraphs(root, node.text);
    if (node.record) renderRecord(root);
    if (node.quote) appendQuotes(root, [node.quote]);

    var hist = el('div', 'history');
    hist.appendChild(el('h3', null, 'What happened in history'));
    if (node.image) {
      var pic = figure(node.image);
      if (pic) hist.appendChild(pic);
    }
    hist.appendChild(el('p', null, node.history));
    if (node.link) {
      var lp = el('p');
      var la = el('a', null, node.link.text);
      la.href = node.link.url;
      la.target = '_blank';
      la.rel = 'noopener';
      lp.appendChild(la);
      hist.appendChild(lp);
    }
    root.appendChild(hist);

    var friends = el('div', 'friends');
    friends.appendChild(el('h3', null, 'People you met or crossed paths with'));
    if (state.friends.length) {
      var ul = el('ul');
      state.friends.forEach(function (k) {
        var li = el('li');
        li.appendChild(personCard(k));
        ul.appendChild(li);
      });
      friends.appendChild(ul);
    } else {
      friends.appendChild(el('p', null, 'Nobody this time. Try a different path.'));
    }
    root.appendChild(friends);

    var ef = el('div', 'endings-found');
    ef.appendChild(el('h3', null, 'Endings found: ' + found.length + ' of ' + allEndings().length));
    var eul = el('ul');
    allEndings().forEach(function (e) {
      var isFound = found.indexOf(e.id) !== -1;
      eul.appendChild(el('li', isFound ? 'found' : '', isFound ? e.title : '???'));
    });
    ef.appendChild(eul);
    root.appendChild(ef);

    var actions = el('div', 'actions');
    var again = el('button', 'primary', 'Play again');
    again.type = 'button';
    again.addEventListener('click', function () { start(state.name); });
    var back = el('button', null, 'Go back one choice');
    back.type = 'button';
    back.addEventListener('click', goBack);
    var toTitle = el('button', null, 'Title screen');
    toTitle.type = 'button';
    toTitle.addEventListener('click', showTitle);
    actions.appendChild(again);
    actions.appendChild(back);
    actions.appendChild(toTitle);
    root.appendChild(actions);
  }

  /* ---------- Wiring ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    start(nameInput.value.trim().slice(0, 20));
  });
  document.getElementById('btn-back').addEventListener('click', goBack);
  document.getElementById('btn-restart').addEventListener('click', showTitle);

  var titleFig = figure('stonewall2016');
  var slot = document.getElementById('title-figure');
  if (titleFig && slot) slot.appendChild(titleFig);

  refreshTitleProgress();
})();
