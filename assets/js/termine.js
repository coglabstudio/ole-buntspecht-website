// Termine auf den Ausmalbild-Seiten und im Kalender: Was ein Datum nennt, steht im HTML mit hidden und data-bis="JJJJ-MM-TT" und wird bis einschließlich diesem Tag gezeigt.
// Solange es zu sehen ist, verschwindet daneben die Fassung ohne Datum (data-ohne-termin). Danach und ohne Skript steht nur sie da.
(function () {
  var d = new Date();
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };
  var heute = d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate());
  [].forEach.call(document.querySelectorAll('[hidden][data-bis]'), function (t) {
    if (t.dataset.bis < heute) return;
    t.hidden = false;
    [].forEach.call(t.parentNode.children, function (n) {
      if (n.hasAttribute('data-ohne-termin')) n.hidden = true;
    });
  });
})();
