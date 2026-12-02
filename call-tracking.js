// Google Ads website call tracking ("EBD website calls" conversion).
// Visitors who arrive from a Google ad see a Google forwarding number that rings
// Eric's phone, so calls are counted even when dialed by hand. Everyone else keeps
// seeing 404-925-7481. Load this right after the Google tag on every page.
(function () {
  if (typeof gtag !== 'function') return;
  var SHOWN = '404-925-7481';
  var DIGITS = '4049257481';

  function swap(formatted, mobile) {
    var d = String(mobile || formatted || '').replace(/\D/g, '');
    if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1);
    if (d.length !== 10 || d === DIGITS) return; // no forwarding number: leave the page alone
    var shown = d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);

    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      if (a.getAttribute('href').indexOf(DIGITS) > -1) a.setAttribute('href', 'tel:+1' + d);
    });

    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walk.nextNode())) {
      if (/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(n.parentNode.nodeName)) continue;
      var t = n.nodeValue;
      // Forwarding numbers may not take texts, so only offer calls here.
      var r = t.split(SHOWN).join(shown).replace(/\bCall or text\b/g, 'Call');
      if (r !== t) n.nodeValue = r;
    }
  }

  gtag('config', 'AW-1040683607');
  gtag('config', 'AW-1040683607/WS0SCI788MMdENeknvAD', {
    phone_conversion_number: SHOWN,
    phone_conversion_callback: function (formatted, mobile) {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { swap(formatted, mobile); });
      } else {
        swap(formatted, mobile);
      }
    }
  });
})();
