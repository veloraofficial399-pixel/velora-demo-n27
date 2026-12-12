/* Runs before the theme: puts the invitation details (sample.js) into the page in English, points the map at the venue, and sends guest replies by WhatsApp. */
(function () {
  var D = JSON.parse(JSON.stringify(window.__BO_SAMPLE));
  window.__BO = D;
  var RSVP_DATE = 'Saturday, 20 February 2027';
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function lines(t) { return esc(t).replace(/\n/g, '<br />'); }
  function el(rec, id) { return document.querySelector('#rec' + rec + ' [data-elem-id="' + id + '"] .tn-atom'); }
  function put(rec, id, html, hideIfEmpty) { var e = el(rec, id); if (!e) return; e.innerHTML = html; if (hideIfEmpty) e.closest('.t396__elem').style.visibility = html ? '' : 'hidden'; }
  var EV = [['1780760554667000001', '1780760554667000002'], ['1780760554667000003', '1780760554668000004'], ['1780760554668000005', '1780760554668000006'], ['1780760554668000007', '1780760554668000008']];
  var WORDS = { 'Nom': 'Name', 'Nombre de personnes': 'Number of guests', 'Serez-vous présent?': 'Will you attend?', 'Serez-vous présent ?': 'Will you attend?', 'Oui': 'Yes', 'Non': 'No', 'Envoyer': 'Send', 'Merci': 'Thank you', 'Champ obligatoire': 'Required field' };
  function english(root) { var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { var t = n.nodeValue.trim(); if (WORDS[t]) n.nodeValue = n.nodeValue.replace(t, WORDS[t]); } root.querySelectorAll('[placeholder]').forEach(function (i) { var p = i.getAttribute('placeholder').trim(); if (WORDS[p]) i.setAttribute('placeholder', WORDS[p]); }); root.querySelectorAll('input[type=radio],option').forEach(function (i) { if (WORDS[i.value]) i.value = WORDS[i.value]; }); }
  /* the parents under the names: a beige band in the theme's own Ovo font */
  function parents(T) {
    var rows = [[T.daughterOf, D.brideParents], [T.sonOf, D.groomParents]].filter(function (r) { return String(r[1] || '').trim(); });
    var box = document.getElementById('vlParents'), after = document.getElementById('rec2443433723');
    if (!rows.length || !after) { if (box) box.remove(); return; }
    if (!document.getElementById('vlParentsCss')) {
      var st = document.createElement('style'); st.id = 'vlParentsCss';
      st.textContent = '#vlParents{position:relative;z-index:20;background:rgb(247,223,195);padding:34px 22px 30px;text-align:center}' +
        '#vlParents .in{display:flex;justify-content:center;gap:22px;max-width:520px;margin:0 auto;padding-top:22px;position:relative}' +
        '#vlParents .in:before{content:"";position:absolute;top:0;left:50%;width:140px;margin-left:-70px;height:1px;background:linear-gradient(90deg,transparent,rgb(184,149,94),transparent)}' +
        '#vlParents .in>div{flex:1;min-width:0}#vlParents .in>div+div{border-left:1px solid rgba(134,103,57,.35);padding-left:22px}#vlParents.one .in>div+div{border:0;padding:0}' +
        '#vlParents span{display:block;font:600 11px/1.3 NewFonts,Georgia,serif;letter-spacing:.24em;text-transform:uppercase;color:rgb(118,88,42);margin-bottom:8px}' +
        '#vlParents b{display:block;font:600 19px/1.4 NewFonts,Georgia,serif;color:rgb(84,60,26)}';
      document.head.appendChild(st);
    }
    if (!box) { box = document.createElement('div'); box.id = 'vlParents'; after.parentNode.insertBefore(box, after.nextSibling); }
    box.className = rows.length === 1 ? 'one' : '';
    box.innerHTML = '<div class="in">' + rows.map(function (r) { return '<div><span>' + esc(r[0]) + '</span><b>' + lines(r[1]) + '</b></div>'; }).join('') + '</div>';
  }
  /* more than four events: the timeline gets one row per extra event (up to 8), copied from the fourth
     row (its time, its name and its small diamond) one row-step lower each time; the line and the artboard grow by the
     same steps. This runs before Tilda lays the artboard out, so Tilda places the new rows itself. */
  var EXTRA = [];
  function rows() {
    var rec = document.getElementById('rec2443433773'), list = (Array.isArray(D.ev) ? D.ev : []).slice(0, 8);
    if (!rec || EXTRA.length) return;
    var named = 0; list.forEach(function (x, i) { if (x && String(x.name || '').trim()) named = i + 1; });
    var more = Math.max(0, named - 4); if (!more) return;
    var q = function (id) { return rec.querySelector('.t396__elem[data-elem-id="' + id + '"]'); };
    var t3 = q(EV[2][1]), t4 = q(EV[3][1]); if (!t3 || !t4) return;
    var step = (+t4.getAttribute('data-field-top-value')) - (+t3.getAttribute('data-field-top-value')) || 77;
    var shift = function (el, by, re) { [].slice.call(el.attributes).forEach(function (a) { if (re.test(a.name) && a.value !== '' && !isNaN(+a.value)) el.setAttribute(a.name, String(+a.value + by)); }); };
    var src = [q(EV[3][0]), t4, q('1780760740624000017')];
    for (var k = 1; k <= more; k++) {
      var made = src.map(function (s) { if (!s) return null; var c = s.cloneNode(true); shift(c, step * k, /^data-field-top(-res-\d+)?-value$/); c.style.top = ''; s.parentNode.appendChild(c); return c; });
      EXTRA.push([made[0], made[1]]);
    }
    /* Tilda's own CSS fixes the line (its svg) and the artboard heights, so those grow here too */
    var line = q('1780760554668000010'), sv = line && line.querySelector('svg');
    if (sv) { sv.setAttribute('preserveAspectRatio', 'none'); var lh = +((sv.getAttribute('viewBox') || '').split(/\s+/)[3]) || 258; sv.style.height = (lh + step * more) + 'px'; }
    var ab = rec.querySelector('.t396__artboard');
    if (ab) { var h = (+ab.getAttribute('data-artboard-height') || 489) + step * more; shift(ab, step * more, /^data-artboard-height(-res-\d+)?$/);
      [ab, rec.querySelector('.t396__carrier'), rec.querySelector('.t396__filter')].forEach(function (x) { if (x) x.style.height = h + 'px'; }); }
  }
  function atom(el, html) { if (!el) return; var a = el.querySelector('.tn-atom'); if (a) a.innerHTML = html; el.style.visibility = html ? '' : 'hidden'; }
  function fill() {
    var T = D.t || {};
    put(2443433693, '1777183175514000001', esc(T.tap));
    put(2443433723, '1779566247730000001', esc(D.bride) + '<br /><br /><br />' + esc(D.groom)); put(2443433723, '1779566247730000004', esc(D.amp)); parents(T);
    put(2443433723, '1779566247730000003', esc(D.dateText)); put(2443433723, '1779626065755000001', esc(D.timeText), true);
    put(2443433743, '1779624381838000001', [D.arabicNames, D.arabicText, D.arabicDate, D.arabicHall].filter(function (x) { return String(x || '').trim(); }).map(lines).join('<br /><br />') + '<br /><br />');
    put(2443433743, '1779472210551000005', esc(D.venueName));
    put(2443433753, '1771277026942000001', esc(T.celebrate)); put(2443433773, '1771277026942000001', esc(T.timeline));
    rows(); EV.forEach(function (p, i) { var x = (D.ev || [])[i] || {}; put(2443433773, p[0], esc(x.name), true); put(2443433773, p[1], x.name ? esc(x.time) : '', true); });
    EXTRA.forEach(function (r, k) { var x = (D.ev || [])[4 + k] || {}; atom(r[0], esc(x.name)); atom(r[1], x.name ? esc(x.time) : ''); });
    put(2443433783, '1771277026942000001', esc(T.venue)); put(2443433783, '1779544773135', esc(D.venueName)); put(2443433783, '1779545032699000001', esc(D.venueCity), true);
    put(2443433793, '1771277026942000001', esc(T.dress)); put(2443433793, '1780768374065000001', esc(T.palette)); put(2443433793, '1779544773135', lines(D.dressText));
    put(2443433803, '1780767478919000003', esc(T.ladiesT)); put(2443433803, '1780767449362000001', lines(D.ladies)); put(2443433803, '1780767518772000004', esc(T.gentT)); put(2443433803, '1780767518772000005', lines(D.gentlemen));
    put(2443433813, '1771277026942000001', esc(T.rsvp)); put(2443433823, '1771277026942000001', esc(T.map)); put(2443433853, '1763405219328', esc(T.end));
    var q = encodeURIComponent(D.mapQuery || [D.venueName, D.venueCity].filter(Boolean).join(', ')); /* an optional Google Maps link (mapLink): a full link that names the place centres the map there, and a small button on the map opens the link */
    var link = String(D.mapLink || '').trim(), at = null; if (/^https:\/\/[^\s"'<>]+$/.test(link)) at = link.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || link.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || link.match(/[?&](?:q|query|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/); else link = '';
    document.querySelectorAll('iframe[data-vl-map]').forEach(function (f) {
      f.src = 'https://www.google.com/maps?q=' + (at ? at[1] + ',' + at[2] + '&z=16' : q) + '&output=embed';
      var w = f.parentNode.className === 'vl-map-box' ? f.parentNode : null, a = w && w.querySelector('a');
      if (!link) { if (a) a.remove(); return; }
      if (!w) { w = document.createElement('span'); w.className = 'vl-map-box'; w.style.cssText = 'position:relative;display:inline-block;line-height:0'; f.parentNode.insertBefore(w, f); w.appendChild(f); }
      if (!a) { a = document.createElement('a'); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open in Google Maps'; a.style.cssText = 'position:absolute;left:50%;bottom:12px;transform:translateX(-50%);z-index:2;padding:9px 16px;border-radius:999px;background:#fff;color:#3b2a20;font:600 13px/1.2 sans-serif;text-decoration:none;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.25)'; w.appendChild(a); }
      a.href = link;
    });
    var au = document.querySelector('#invitation-audio source'); if (au && D.song) { au.src = D.song; au.parentNode.load(); }
    document.title = (D.bride + ' & ' + D.groom + ' · Wedding Invitation').trim();
    english(document.body);
  }
  /* guest replies: the theme's own form opens WhatsApp with the reply */
  function send(e) {
    var t = e.target, f = t && t.closest && (e.type === 'submit' ? t : t.closest('#rec2443433813 [type=submit],#rec2443433813 .t-submit') && t.closest('form'));
    if (!f || !f.closest('#rec2443433813')) return; e.preventDefault(); e.stopImmediatePropagation();
    var name = '', n = 1, yes = 'Yes'; f.querySelectorAll('input,textarea,select').forEach(function (i) { var k = (i.name || '').toLowerCase(); if (/^(nom|name)$/.test(k)) name = i.value; else if (/nombre|guests|number/.test(k)) n = parseInt(i.value, 10) || 1; else if (i.type === 'radio' && i.checked) yes = /sorry|cannot|désolé|^non|^no/i.test(i.value) ? 'No' : 'Yes'; });
    if (!name.trim()) { alert('Please write your name.'); return; }
    var msg = 'RSVP \u2014 ' + D.bride + ' & ' + D.groom + "'s wedding (" + RSVP_DATE + ')\nName: ' + name.trim() + '\nAttending: ' + (yes === 'Yes' ? 'Yes' : 'No') + '\nGuests: ' + (yes === 'Yes' ? n : 0) + '\nNote: -';
    window.open('https://wa.me/917025423395?text=' + encodeURIComponent(msg), '_blank');
    f.innerHTML = '<p style="text-align:center;font:18px/1.5 Georgia,serif;color:#5b4a3a;padding:30px 10px">Thank you, ' + esc(name.trim()) + '. Your reply has been sent.</p>';
  }
  /* the theme sends its form on the button click itself, so the click is caught first */
  document.addEventListener('click', send, true); document.addEventListener('submit', send, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill); else fill();
  /* the form is drawn a moment later; its words come in English too */
  var tries = 0, t = setInterval(function () { english(document.body); if (++tries > 20) clearInterval(t); }, 500);
})();
