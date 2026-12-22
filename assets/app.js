// Theme and language switches; the choice is remembered in the browser.
(function () {
  // Site folder, worked out from the address of this script.
  var base = new URL('../', document.currentScript.src);

  // Favicon
  var icon = document.createElement('link');
  icon.rel = 'icon';
  icon.href = new URL('assets/img/logo.png', base).href;
  document.head.appendChild(icon);

  function both(en, it) {
    return '<span class="en">' + en + '</span><span class="it" lang="it">' + (it || en) + '</span>';
  }
  // "cv/" and "cv/index.html" are the same page.
  function clean(path) { return path.replace(/index[.]html$/, ''); }

  // Navigation bar, the same on every page. The tabs are listed in nav.js.
  var links = PAGES.map(function (page) {
    var url = new URL(page.path + 'index.html', base);
    var current = clean(url.pathname) === clean(location.pathname) ? ' aria-current="page"' : '';
    return '<a href="' + url.href + '"' + current + '>' + both(page.en, page.it) + '</a>';
  }).join('');
  var header = document.createElement('header');
  header.innerHTML =
    '<div class="wrap bar">' +
    '<a class="brand" href="' + new URL('index.html', base).href + '">' + SITE_NAME + '</a>' +
    '<nav>' + links + '</nav>' +
    '<div class="tools">' +
    '<button type="button" id="lang"><span class="en">IT</span><span class="it">EN</span></button>' +
    '<button type="button" id="theme">' + ICONS.moon + ICONS.sun + '</button>' +
    '</div></div><div class="stripes" aria-hidden="true"></div>';
  // header.innerHTML =
  //   '<div class="wrap bar">' +
  //   '<a class="brand" href="' + new URL('index.html', base).href + '">' +
  //   '<img src="' + icon.href + '" alt="" width="28" height="28" style="vertical-align:middle;margin-right:8px">' +
  //   SITE_NAME + '</a>' +
  //   '<nav>' + links + '</nav>' +
  //   '<div class="tools">' +
  //   '<button type="button" id="lang"><span class="en">IT</span><span class="it">EN</span></button>' +
  //   '<button type="button" id="theme">' + ICONS.moon + ICONS.sun + '</button>' +
  //   '</div></div><div class="stripes" aria-hidden="true"></div>';
  document.body.prepend(header);

  // Contact icons, listed in contacts.js.
  document.querySelectorAll('[data-contacts]').forEach(function (list) {
    CONTACTS.forEach(function (contact) {
      var item = document.createElement('li');
      var link = document.createElement('a');
      link.href = contact.url;
      link.title = contact.name;
      link.setAttribute('aria-label', contact.name);
      link.innerHTML = ICONS[contact.icon] || contact.name;
      item.appendChild(link);
      list.appendChild(item);
    });
  });

  var root = document.documentElement;
  var theme = document.getElementById('theme');
  var lang = document.getElementById('lang');
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
  function labels() {
    var it = root.lang === 'it', dark = root.dataset.theme === 'dark';
    theme.setAttribute('aria-label', dark ? (it ? 'Passa al tema chiaro' : 'Switch to light theme') : (it ? 'Passa al tema scuro' : 'Switch to dark theme'));
    lang.setAttribute('aria-label', it ? 'Switch to English' : 'Passa all’italiano');
  }
  theme.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    save('theme', root.dataset.theme); labels();
  });
  lang.addEventListener('click', function () {
    root.lang = root.lang === 'it' ? 'en' : 'it';
    save('lang', root.lang); labels();
  });
  labels();

  // Footer, written here once for every page.
  // The date is the last publication of the page: no need to edit it.
  var updated = new Date(document.lastModified);
  function date(locale) {
    return updated.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }
  var footer = document.createElement('footer');
  footer.className = 'wrap';
  document.body.appendChild(footer);
  footer.innerHTML =
    '© ' + updated.getFullYear() + ' Alessandro Conti · ' +
    '<span class="en">Last updated: ' + date('en-US') + '</span>' +
    '<span class="it" lang="it">Ultimo aggiornamento: ' + date('it-IT') + '</span>';
})();
