// Builds the repository cards from repos.js, with data taken from GitHub.
(function () {
  var CACHE = 'github-repos';
  var HOUR = 60 * 60 * 1000;
  var box = document.getElementById('repos');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // Both languages are written; the CSS shows the active one.
  function bilingual(parent, en, it) {
    var a = el('span', 'en', en), b = el('span', 'it', it || en);
    b.lang = 'it';
    parent.append(a, b);
    return parent;
  }

  var selected = ''; // '' = every language
  var filters = el('div', 'filters');
  box.before(filters);

  // Buttons are made from the languages GitHub reports, most used first.
  function renderFilters(data) {
    var count = {};
    GROUPS.forEach(function (group) {
      group.repos.forEach(function (name) {
        var language = (data[name.toLowerCase()] || {}).language;
        if (language) count[language] = (count[language] || 0) + 1;
      });
    });
    var languages = Object.keys(count).sort(function (a, b) {
      return count[b] - count[a] || a.localeCompare(b);
    });
    if (languages.indexOf(selected) < 0) selected = '';
    filters.textContent = '';
    filters.hidden = !languages.length;
    [''].concat(languages).forEach(function (language) {
      var button = el('button');
      button.type = 'button';
      if (language) button.textContent = language;
      else bilingual(button, 'All', 'Tutti');
      button.dataset.language = language;
      button.addEventListener('click', function () {
        selected = language;
        applyFilter();
      });
      filters.append(button);
    });
  }

  // Hides the cards of other languages, and the groups left empty.
  function applyFilter() {
    filters.querySelectorAll('button').forEach(function (button) {
      button.setAttribute('aria-pressed', button.dataset.language === selected);
    });
    box.querySelectorAll('section').forEach(function (section) {
      var visible = 0;
      section.querySelectorAll('.repo').forEach(function (card) {
        card.hidden = selected !== '' && card.dataset.language !== selected;
        if (!card.hidden) visible++;
      });
      section.hidden = !visible;
    });
  }

  function render(data) {
    box.textContent = '';
    GROUPS.forEach(function (group) {
      var section = el('section');
      var grid = el('div', 'grid');
      section.append(bilingual(el('h2'), group.title.en, group.title.it), grid);
      group.repos.forEach(function (name) {
        var info = data[name.toLowerCase()] || {};
        var text = (typeof TEXTS !== 'undefined' && TEXTS[name]) || {};
        var card = el('a', 'card repo');
        card.href = 'https://github.com/' + GITHUB_USER + '/' + encodeURIComponent(name);
        card.append(el('b', '', name));
        var en = info.description || text.en || '';
        card.append(bilingual(el('div', 'desc'), en, text.it || en));
        card.append(el('small', '', info.language || ''));
        card.dataset.language = info.language || '';
        grid.append(card);
      });
      box.append(section);
    });
    renderFilters(data);
    applyFilter();
  }

  function readCache() {
    try { return JSON.parse(localStorage.getItem(CACHE)); } catch (e) { return null; }
  }

  // GitHub returns at most 100 repositories per page.
  function download(page, all) {
    return fetch('https://api.github.com/users/' + GITHUB_USER + '/repos?per_page=100&page=' + page)
      .then(function (response) {
        if (!response.ok) throw new Error('GitHub ' + response.status);
        return response.json();
      })
      .then(function (list) {
        list.forEach(function (r) {
          all[r.name.toLowerCase()] = { description: r.description, language: r.language };
        });
        return list.length === 100 ? download(page + 1, all) : all;
      });
  }

  var cache = readCache();
  // Show the cards at once, then refresh them if the saved data is old.
  render(cache ? cache.data : {});
  if (!cache || Date.now() - cache.time > HOUR) {
    download(1, {}).then(function (data) {
      render(data);
      try { localStorage.setItem(CACHE, JSON.stringify({ time: Date.now(), data: data })); } catch (e) {}
    }).catch(function (error) { console.warn(error); });
  }
})();
