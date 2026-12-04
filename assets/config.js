/* Shared site config: the one place that knows the backend, the nav, and the logo.
   Loaded by every page (public and gated) before site.js / club.js. */
window.AIHC_CONFIG = (function(){
  'use strict';

  var API_BASE = 'https://aihc-notes-690dcde965fd.herokuapp.com';

  var SITE_HOSTS = ['aihomebrewclub.com', 'www.aihomebrewclub.com', 'bb723.github.io',
                    'aibrownbag.com', 'www.aibrownbag.com', 'localhost', '127.0.0.1'];

  /* The one nav. Order is display order; group headings render on change.
     Members see only 'The club'; the other groups are admin-only. */
  var DECKS = [
    {id: 'members', title: 'The members&rsquo; room', desc: 'Your front door: chat, recipes, the next table.', group: 'The club'},
    {id: 'chat', title: 'The clubhouse', desc: 'Members&rsquo; chat and the bulletin board.', group: 'The club'},
    {id: 'recipes', title: 'The recipe box', desc: 'Public prompt library, one steal at a time.', group: 'The club'},
    {id: 'waterville', title: 'Waterville', desc: 'Public meetup page: agendas, seats, QR.', group: 'The club'},
    {id: 'portland', title: 'Portland', desc: 'Public meetup page: agendas, seats, QR.', group: 'The club'},
    {id: 'miami', title: 'Miami', desc: 'Public meetup page: agendas, seats, QR.', group: 'The club'},
    {id: 'online', title: 'Online', desc: 'The virtual table: agenda, seats, the Teams link.', group: 'The club'},
    {id: 'events', title: 'The circuit', desc: 'Every meetup, mapped and dated.', group: 'The club'},
    {id: 'home', title: 'The invite', desc: 'The public landing page.', group: 'The club'},
    {id: 'admin', title: 'Meetup controls', desc: 'Create meetups, edit agendas, the keyring.', group: 'The back office', admin: true},
    {id: 'charter', title: 'The Charter', desc: 'The whole plan. Every pitch is cut from this.', group: 'The pitches &amp; plans', admin: true},
    {id: 'invest', title: 'Investor pitch', desc: 'The hardest room in America.', group: 'The pitches &amp; plans', admin: true},
    {id: 'join', title: 'Attendee pitch', desc: 'Come to the first meetup.', group: 'The pitches &amp; plans', admin: true},
    {id: 'why', title: 'Why we meet', desc: 'Fear, lies, and folding chairs.', group: 'The pitches &amp; plans', admin: true},
    {id: 'kit101', title: 'The 101 kit', desc: 'Twelve live demos, step by step.', group: 'The pitches &amp; plans', admin: true},
    {id: 'funding', title: 'The funding plan', desc: 'Grants, links, deadlines, in unlock order.', group: 'The pitches &amp; plans', admin: true},
    {id: 'model', title: 'The model', desc: 'The studio P&amp;L, live.', group: 'The pitches &amp; plans', admin: true}
  ];

  /* Root-level pages; everything else lives under deck/. 'feed' stays routable for old links. */
  var ROOT_PAGES = {feed: 1, chat: 1, waterville: 1, portland: 1, miami: 1, online: 1, recipes: 1, members: 1, events: 1, rsvp: 1, lend: 1};

  /* The circuit map: where each chapter sits on the hand-drawn Maine SVG
     (viewBox 0 0 400 520 in events.html). One line per town as chapters open;
     the server's CHAPTERS map (server/server.js) names the same towns for email.
     A town outside Maine names its state in `place` (the pages assume Maine otherwise) and sits
     in a framed corner of the map: `inset` is the state's name on the frame, `box` the frame.
     A table with no town (the online one) is `virtual: true` with no x/y: the map draws no pin, the
     cards say "The online table" instead of a chapter number, and `place` is its dateline.
     `pic` is the town's picture (the same one its page carries), shown on the seat page and the card,
     with the Commons title, author and licence for the credit line. */
  var CITY_POINTS = {
    waterville: {x: 156, y: 334, label: 'Waterville', page: 'waterville.html',
                 pic: {src: 'assets/post-office-waterville-maine-87288.jpg', w: 1920, h: 1220, pos: 'center 72%',
                       alt: 'The Waterville post office on a linen postcard from the 1930s or 40s, with its columns, a flag and the elm out front',
                       title: 'Post Office, Waterville, Maine (87288)', url: 'https://commons.wikimedia.org/wiki/File:Post_Office,_Waterville,_Maine_(87288).jpg',
                       by: 'Tichnor Brothers, Publisher', license: 'public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/'}},
    portland:   {x: 110, y: 427, label: 'Portland', page: 'portland.html',
                 pic: {src: 'assets/union-station-portland-maine.jpg', w: 1920, h: 1225, pos: 'center 70%',
                       alt: 'Union Station in Portland, Maine, with its clock tower, on a postcard from about 1946',
                       title: 'Union Station, Portland, Maine', url: 'https://commons.wikimedia.org/wiki/File:Union_Station,_Portland,_Maine.jpg',
                       by: 'Unknown author', license: 'public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/'}},
    miami:      {x: 278, y: 482, label: 'Miami', page: 'miami.html', place: 'Florida',
                 inset: 'Florida', box: {x: 258, y: 442, w: 134, h: 72},
                 pic: {src: 'assets/miami-skyline-macarthur-causeway-79451.jpg', w: 1920, h: 1224, pos: 'center 74%',
                       alt: 'The Miami skyline across Biscayne Bay from the MacArthur Causeway, palms in front, on a linen postcard from the 1930s',
                       title: 'Tichnor Bros. 499 (79451) - Miami Skyline from MacArthur Causeway, Miami, Florida front',
                       url: 'https://commons.wikimedia.org/wiki/File:Tichnor_Bros._499_(79451)_-_Miami_Skyline_from_MacArthur_Causeway,_Miami,_Florida_front.jpg',
                       by: 'Tichnor Brothers', license: 'public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/'}},
    online:     {label: 'Online', page: 'online.html', place: 'from anywhere', virtual: true,
                 pic: {src: 'assets/apple-i-computer-smithsonian.jpg', w: 1920, h: 1166, pos: 'center 55%',
                       alt: 'An original Apple I from 1976, its board in a wooden case with a keyboard, on display at the Smithsonian',
                       title: 'Apple I Computer', url: 'https://commons.wikimedia.org/wiki/File:Apple_I_Computer.jpg',
                       by: 'Ed Uthman', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/'}}
  };

  /* the credit line under a town's picture, from its `pic` (Wikimedia Commons, with the licence) */
  function picCredit(pic){
    var e = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
    return 'Picture: <a href="' + e(pic.url) + '">\u201c' + e(pic.title) + '\u201d</a> by ' + e(pic.by) +
      ', <a href="' + e(pic.licenseUrl) + '">' + e(pic.license) + '</a>, via Wikimedia Commons.';
  }

  function deckHref(id){
    var local = location.protocol === 'file:' || SITE_HOSTS.indexOf(location.hostname) !== -1;
    var inDeck = /\/deck\//.test(location.pathname);
    var up = inDeck ? '../' : '';
    if (id === 'home') return local ? up + 'index.html' : 'https://aihomebrewclub.com/';
    if (ROOT_PAGES[id]) return local ? up + id + '.html' : 'https://aihomebrewclub.com/' + id + '.html';
    return local ? (inDeck ? '' : 'deck/') + id + '.html' : 'https://aihomebrewclub.com/deck/' + id + '.html';
  }

  /* Renders the member nav into a .deckpane element (the public-page hamburger and the decks).
     currentId gets the "here" mark. role 'admin' unlocks the back-office groups. */
  function buildDeckPane(pane, currentId, role){
    if (!pane) return;
    pane.innerHTML = '';
    var lastGroup = '';
    DECKS.forEach(function(d){
      if (d.admin && role !== 'admin') return;
      if (d.group !== lastGroup){
        var h = document.createElement('h3');
        h.innerHTML = d.group;
        pane.appendChild(h);
        lastGroup = d.group;
      }
      var a = document.createElement('a');
      a.href = deckHref(d.id);
      if (location.protocol !== 'file:' && SITE_HOSTS.indexOf(location.hostname) === -1) a.target = '_blank';
      if (d.id === currentId) a.className = 'here';
      a.innerHTML = '<span class="t">' + d.title + '</span><span class="d">' + d.desc + '</span>';
      pane.appendChild(a);
    });
    var c = document.createElement('button');
    c.className = 'close'; c.type = 'button'; c.textContent = 'Close';
    c.addEventListener('click', function(){ document.body.classList.remove('deck-open'); });
    pane.appendChild(c);
  }

  /* Renders the club shell sidebar (members.html, chat.html, deck/admin.html).
     Fills el with the brand, grouped .navi links, and an empty .me block that club.js
     paints on unlock. extra = optional {group, items:[{id, title, href, k}]} injected
     after the matching group (chat rooms, console panels). Returns el. */
  function buildSideNav(el, currentId, role, extras){
    if (!el) return el;
    el.innerHTML = '';
    var brand = document.createElement('a');
    brand.className = 'brand'; brand.href = deckHref('home');
    brand.innerHTML = '<span class="logo" data-size="26" aria-hidden="true"></span><span>The AI Homebrew Club</span>';
    el.appendChild(brand);
    var groups = {}, order = [];
    DECKS.forEach(function(d){
      if (d.admin && role !== 'admin') return;
      if (!groups[d.group]){ groups[d.group] = []; order.push(d.group); }
      groups[d.group].push(d);
    });
    order.forEach(function(g){
      var box = document.createElement('div');
      box.className = 'grp';
      var h = document.createElement('span'); h.className = 'h'; h.innerHTML = g;
      box.appendChild(h);
      groups[g].forEach(function(d){
        var a = document.createElement('a');
        a.className = 'navi' + (d.id === currentId ? ' here' : '');
        a.href = deckHref(d.id);
        a.setAttribute('data-nav', d.id);
        a.innerHTML = d.title;
        box.appendChild(a);
      });
      el.appendChild(box);
      (extras || []).forEach(function(x){
        if (x.after !== g) return;
        var xb = document.createElement('div');
        xb.className = 'grp'; xb.id = x.id || '';
        var xh = document.createElement('span'); xh.className = 'h'; xh.innerHTML = x.group;
        xb.appendChild(xh);
        (x.items || []).forEach(function(it){
          var a = document.createElement('a');
          a.className = 'navi' + (it.here ? ' here' : '');
          a.href = it.href || '#';
          if (it.id) a.setAttribute('data-nav', it.id);
          a.innerHTML = it.title + (it.k != null ? ' <span class="k">' + it.k + '</span>' : '');
          xb.appendChild(a);
        });
        el.appendChild(xb);
      });
    });
    var me = document.createElement('div');
    me.className = 'me';
    me.innerHTML = '<span class="av av-ink" id="meAv"></span><span class="who"><b id="meName"></b><span id="meRole"></span></span>';
    el.appendChild(me);
    if (typeof paintLogos === 'function') paintLogos(el);
    return el;
  }

  /* The mark: a notice pinned to the board. Paints every <span class="logo" data-size="N"> under root. */
  var LOGO = '<svg viewBox="0 0 120 120" fill="none" role="img" aria-label="A pinned notice">' +
    '<rect x="14" y="14" width="92" height="92" rx="10" fill="var(--ink)"/>' +
    '<rect x="32" y="38" width="56" height="9" rx="2" fill="var(--paper)"/>' +
    '<rect x="32" y="56" width="40" height="9" rx="2" fill="var(--paper)"/>' +
    '<rect x="32" y="74" width="48" height="9" rx="2" fill="var(--paper)"/>' +
    '<circle cx="90" cy="30" r="7" fill="var(--accent)"/></svg>';

  function paintLogos(root){
    (root || document).querySelectorAll('.logo').forEach(function(el){
      var size = el.getAttribute('data-size') || '150';
      el.innerHTML = LOGO;
      var svg = el.firstChild;
      if (svg){ svg.setAttribute('width', size); svg.setAttribute('height', size); svg.style.display = 'inline-block'; }
    });
  }

  /* the potluck ladder: 101 fork, 201 casserole, 301 lunch counter */
  function lvlsvg(inner){ return '<svg viewBox="0 0 80 120" fill="none" aria-hidden="true">' + inner + '</svg>'; }
  var LEVELS = {
    1: lvlsvg(
      '<path d="M40 114 V56" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M30 22 v20 a10 10 0 0 0 20 0 V22" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M40 22 v20" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="34" y="66" width="12" height="18" rx="6" fill="var(--teal)"/>'),
    2: lvlsvg(
      '<ellipse cx="40" cy="84" rx="28" ry="12" fill="var(--tangerine)" stroke="var(--ink)" stroke-width="4"/>' +
      '<path d="M14 78 a26 16 0 0 1 52 0" fill="var(--lemon)" stroke="var(--ink)" stroke-width="4"/>' +
      '<circle cx="40" cy="58" r="5" fill="var(--ink)"/>' +
      '<path d="M30 44 c-3 -5 3 -8 0 -13" stroke="var(--teal)" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M50 44 c-3 -5 3 -8 0 -13" stroke="var(--sky)" stroke-width="4" stroke-linecap="round"/>'),
    3: lvlsvg(
      '<rect x="14" y="56" width="52" height="42" rx="7" fill="var(--berry)" stroke="var(--ink)" stroke-width="4"/>' +
      '<path d="M14 66 h-7" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M66 66 h7" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M12 56 h56" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="40" cy="47" r="5" fill="var(--ink)"/>' +
      '<path d="M28 36 c-3 -5 3 -8 0 -14" stroke="var(--teal)" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M40 32 c-3 -6 3 -9 0 -16" stroke="var(--tangerine)" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M52 36 c-3 -5 3 -8 0 -14" stroke="var(--lemon)" stroke-width="4" stroke-linecap="round"/>')
  };
  function paintLevels(root, w, h){
    (root || document).querySelectorAll('.lvlicon').forEach(function(el){
      el.innerHTML = LEVELS[el.getAttribute('data-level') || '1'] || '';
      var svg = el.firstChild;
      if (svg){ svg.setAttribute('width', String(w || 64)); svg.setAttribute('height', String(h || 88)); }
    });
  }

  /* the traffic beacon: one first-party, cookieless ping per page load so the
     back office can see where people go. Sends the path, the referrer, the ?ref=
     tag, a device class, and the language; nothing that identifies a person.
     Honors Do Not Track / Global Privacy Control and stays quiet on localhost. */
  (function beacon(){
    try {
      if (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl) return;
      var q = new URLSearchParams(location.search);
      var w = window.innerWidth || 0;
      var dev = w < 700 ? 'phone' : (w < 1100 && ('ontouchstart' in window) ? 'tablet' : 'desktop');
      var payload = JSON.stringify({
        page: location.pathname,
        ref: document.referrer || '',
        src: q.get('ref') || q.get('utm_source') || '',
        dev: dev,
        lang: (navigator.language || '').slice(0, 8)
      });
      var url = API_BASE + '/hits';
      if (navigator.sendBeacon) navigator.sendBeacon(url, payload);
      else fetch(url, {method: 'POST', body: payload, headers: {'Content-Type': 'text/plain'}, keepalive: true}).catch(function(){});
    } catch(e){}
  })();

  return {
    API_BASE: API_BASE,
    SYNC_URL: API_BASE + '/notes',
    SITE_HOSTS: SITE_HOSTS,
    DECKS: DECKS,
    CITY_POINTS: CITY_POINTS,
    picCredit: picCredit,
    LOGO: LOGO,
    deckHref: deckHref,
    buildDeckPane: buildDeckPane,
    buildSideNav: buildSideNav,
    paintLogos: paintLogos,
    paintLevels: paintLevels
  };
})();
