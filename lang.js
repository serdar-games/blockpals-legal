// Picks Turkish or English from ?lang=, the saved choice or the browser language.
(function () {
  var html = document.documentElement;
  var pick = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var lang = pick || saved || ((navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en');
  function apply(l) {
    html.classList.toggle('en', l === 'en');
    html.lang = l;
    var buttons = document.querySelectorAll('nav button');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(buttons[i].dataset.lang === l));
  }
  apply(lang);
  document.addEventListener('DOMContentLoaded', function () {
    apply(lang);
    var buttons = document.querySelectorAll('nav button');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (e) {
        var l = e.currentTarget.dataset.lang;
        try { localStorage.setItem('lang', l); } catch (err) {}
        apply(l);
      });
    }
  });
})();
