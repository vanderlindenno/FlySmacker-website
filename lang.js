// The browser speaks a language this page also exists in? Offer it at the top. No automatic jump:
// who came here for English stays here, and nothing is stored.
(function () {
  var here = document.documentElement.lang.toLowerCase(), bar = document.querySelector('.bar-links, main > header');
  var links = [].slice.call(document.querySelectorAll('.langs a'));
  function find(want) {
    want = want.toLowerCase().replace(/^(no|nn)\b/, 'nb').replace(/^in\b/, 'id').replace(/^bs\b/, 'hr');
    var base = want.split('-')[0];
    return links.filter(function (a) { return a.hreflang.toLowerCase() === want; })[0] ||
      links.filter(function (a) { return a.hreflang.toLowerCase().split('-')[0] === base; })[0];
  }
  var wants = navigator.languages || [navigator.language || 'en'], hit = null;
  for (var i = 0; i < wants.length && !hit; i++) hit = find(wants[i]);
  if (!bar || !hit || hit.hreflang.toLowerCase() === here) return;
  var tip = document.createElement('a');
  tip.href = hit.href; tip.lang = hit.lang; tip.hreflang = hit.hreflang; tip.textContent = hit.textContent;
  tip.className = bar.className === 'bar-links' ? 'bar-lang' : 'lang-tip';
  bar.insertBefore(tip, bar.className === 'bar-links' ? bar.firstChild : null);
})();
