// Mitmach-Kalender: kennzeichnet vergangene, laufende und den nächsten Termin. Ohne Skript bleibt die Liste vollständig lesbar.
(function () {
  var d = new Date();
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };
  var heute = d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate());
  var schild = function (t, text) {
    var s = document.createElement('p');
    s.className = 'termin-stand';
    s.textContent = text;
    t.insertBefore(s, t.firstChild);
  };
  var erster = null, stichtag = '9999';
  [].forEach.call(document.querySelectorAll('.termin[data-bis]'), function (t) {
    if (t.dataset.bis < heute) {
      if (t.dataset.danach) { schild(t, t.dataset.danach); return; }
      t.classList.add('vorbei'); schild(t, 'Vorbei'); return;
    }
    var laeuft = t.dataset.von <= heute;
    if (laeuft && 'offen' in t.dataset) return; // Tage noch nicht bekannt
    if (laeuft) schild(t, 'Jetzt mitmachen');
    // zählt als Nächstes: wer zuerst beginnt oder, wenn er schon läuft, zuerst endet
    var tag = laeuft ? t.dataset.bis : t.dataset.von;
    if (tag <= stichtag) { stichtag = tag; erster = t; }
  });
  var feld = document.getElementById('naechster');
  if (!feld) return;
  feld.hidden = false;
  if (!erster) {
    feld.href = 'index.html#gratis';
    feld.querySelector('.kal-naechster-wann').textContent = 'Die Aktionen für dieses Jahr sind vorbei';
    feld.querySelector('strong').textContent = 'Zu den Gratis-Ausmalbildern';
    return;
  }
  var jetzt = erster.dataset.von <= heute;
  if (!jetzt) schild(erster, 'Als Nächstes');
  feld.href = '#' + erster.id;
  feld.querySelector('.kal-naechster-wann').textContent = (jetzt ? 'Jetzt mitmachen: ' : 'Als Nächstes: ') + erster.dataset.wann;
  feld.querySelector('strong').textContent = erster.querySelector('h3').textContent;
})();
