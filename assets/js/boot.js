(function () {
  var d = document.documentElement;
  var rm = localStorage.getItem('tekmer_a11y_reduced_motion');
  var ct = localStorage.getItem('tekmer_a11y_contrast');
  var sc = localStorage.getItem('tekmer_a11y_text_scale');
  var lg = localStorage.getItem('tekmer_lang');
  var osReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var reduced = rm === 'true' || (rm !== 'false' && osReduce);

  if (rm === 'true' || rm === 'false') d.setAttribute('data-reduced-motion', rm);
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
