/* Großansicht der Beispielseiten. Ohne Skript öffnet der Link einfach das Bild. */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('a.gross'));
  if (!links.length || !window.HTMLDialogElement) return;
  var d = document.createElement('dialog');
  d.className = 'grossansicht';
  d.setAttribute('aria-label', 'Beispielseite groß ansehen');
  d.innerHTML = '<div class="grossansicht-innen"><img alt=""><p class="einleitung" aria-live="polite"></p>' +
    '<div class="grossansicht-knoepfe"><button type="button" data-schritt="-1" aria-label="Vorherige Seite">‹</button>' +
    '<button type="button" data-schritt="0">Schließen</button>' +
    '<button type="button" data-schritt="1" aria-label="Nächste Seite">›</button></div></div>';
  document.body.appendChild(d);
  var bild = d.querySelector('img'), text = d.querySelector('p'), jetzt = 0, start = null;
  function zeige(i) {
    jetzt = (i + links.length) % links.length;
    var a = links[jetzt];
    bild.src = a.href;
    bild.alt = a.querySelector('img').alt;
    text.textContent = a.dataset.text;
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      zeige(i);
      d.showModal();
    });
  });
  d.addEventListener('click', function (e) {
    var k = e.target.closest('button');
    if (k) { if (k.dataset.schritt === '0') d.close(); else zeige(jetzt + Number(k.dataset.schritt)); }
    else if (e.target === d) d.close();
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') zeige(jetzt - 1);
    if (e.key === 'ArrowRight') zeige(jetzt + 1);
  });
  d.addEventListener('touchstart', function (e) { start = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  d.addEventListener('touchend', function (e) {
    if (start === null) return;
    var weg = e.changedTouches[0].clientX - start;
    start = null;
    if (Math.abs(weg) > 50) zeige(jetzt + (weg < 0 ? 1 : -1));
  });
})();
