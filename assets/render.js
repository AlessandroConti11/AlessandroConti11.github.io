// Fills the pages with the data written in cv.js and skills.js.
(function () {
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // A value is a string, or { en, it }: both are written and the CSS shows the active one.
  function add(parent, value) {
    if (typeof value === 'string') {
      parent.append(value);
    } else if (value) {
      var en = el('span', 'en', value.en), it = el('span', 'it', value.it || value.en);
      it.lang = 'it';
      parent.append(en, it);
    }
    return parent;
  }

  function make(tag, className, value) {
    return add(el(tag, className), value);
  }

  var PRESENT = { en: 'present', it: 'presente' };

  function period(job) {
    var end = job.to === null ? PRESENT : job.to;
    if (typeof end === 'string') return job.from === end ? end : job.from + ' - ' + end;
    return { en: job.from + ' - ' + end.en, it: job.from + ' - ' + end.it };
  }

  // about: current job under the photo
  var now = document.getElementById('now');
  if (now && typeof CV !== 'undefined') {
    var job = CV.experience.find(function (j) { return j.to === null; });
    if (job) {
      var card = el('div', 'card');
      var when = add(el('small'), { en: 'now · ', it: 'ora · ' });
      add(when, period(job));
      card.append(when, make('strong', '', job.role), el('span', '', job.company));
      now.append(card);
    }
  }

  // skills
  var skills = document.getElementById('skills');
  if (skills && typeof SKILLS !== 'undefined') {
    SKILLS.forEach(function (group) {
      var row = el('section', 'row');
      var list = el('ul', 'chips');
      group.items.forEach(function (item) { list.append(make('li', '', item)); });
      row.append(make('h2', '', group.title), list);
      skills.append(row);
    });
  }

  // cv
  var cv = document.getElementById('cv');
  if (!cv || typeof CV === 'undefined') return;

  function section(title, items, parent) {
    var node = el('section');
    node.append(make('h2', '', title), ...items);
    (parent || cv).append(node);
  }
  // Experience and education share one vertical line, newest at the top.
  var timeline = el('div', 'timeline');
  cv.append(timeline);

  function item(when, title, place, details, courses) {
    var card = el('div', 'card item');
    var body = el('div');
    var where = make('span', '', place);
    if (details) {
      where.append(' · ');
      add(where, details);
    }
    body.append(make('strong', '', title), where);
    (courses || []).forEach(function (list, i) {
      var box = el('details');
      var n = i + 1;
      var ordinal = n + (['st', 'nd', 'rd'][i] || 'th');
      box.append(
        make('summary', '', { en: ordinal + ' year courses', it: 'Corsi del ' + n + '° anno' }),
        el('p', '', list.join(' · '))
      );
      body.append(box);
    });
    card.append(make('div', 'when', when), body);
    return card;
  }

  section({ en: 'Experience', it: 'Esperienza' }, CV.experience.map(function (j) {
    return item(period(j), j.role, j.company, j.details);
  }), timeline);
  section({ en: 'Education', it: 'Formazione' }, CV.education.map(function (e) {
    return item(e.year, e.title, e.place, null, e.courses);
  }), timeline);
  section({ en: 'Certifications', it: 'Certificazioni' }, CV.certifications.map(function (c) {
    return item(c.year, c.title, c.place);
  }));

  // Side column: a title followed by one line for each entry.
  function block(id, title, lines, separator) {
    var box = document.getElementById(id);
    var heading = make('h3', '', title);
    box.append(heading);
    lines.forEach(function (line, i) {
      if (i) box.append(separator || el('br'));
      add(box, line);
    });
    return box;
  }
  block('info', { en: 'General Information', it: 'Informazioni generali' }, CV.info);
  var interests = block('interests', { en: 'Interests', it: 'Interessi' }, CV.interests);
  var other = el('div');
  other.id = 'other';
  interests.after(other);
  block('other', { en: 'Other Interests', it: 'Altri interessi' }, CV.otherInterests, ' · ');
})();
