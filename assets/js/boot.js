(function () {
  var d = document.documentElement;
  var read = function (key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  };
  var rm = read('tekmer_a11y_reduced_motion');
  var ct = read('tekmer_a11y_contrast');
  var sc = read('tekmer_a11y_text_scale');
  var lg = read('tekmer_lang');
  var reduced = rm === 'true';

  if (reduced) d.setAttribute('data-reduced-motion', 'true');
  d.setAttribute('data-motion', reduced ? 'off' : 'on');
  if (ct === 'high') d.setAttribute('data-contrast', 'high');
  if (sc === 'lg' || sc === 'xl') d.setAttribute('data-text-scale', sc);
  if (lg === 'en' || lg === 'de' || lg === 'ar') {
    d.setAttribute('lang', lg);
    if (lg === 'ar') {
      d.setAttribute('dir', 'rtl');
      var bs = document.getElementById('tekmerBootstrapCss');
      if (bs) bs.setAttribute('href', 'assets/css/bootstrap-5.3.9-dist/css/bootstrap.rtl.min.css');
    }
  }
})();
