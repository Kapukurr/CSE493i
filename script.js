// Phone menu and "you are here" marker for the sidebar.
(function () {
  var sidebar = document.getElementById('sidebar');
  var toggle = sidebar.querySelector('.menu-toggle');
  var links = Array.prototype.slice.call(sidebar.querySelectorAll('.nav-list a'));

  function setOpen(open) {
    sidebar.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }

  toggle.addEventListener('click', function () {
    setOpen(!sidebar.classList.contains('is-open'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  links.forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });

  // Mark the section currently in view. Only links to this page's own
  // sections take part; a link marked aria-current="page" keeps its mark.
  if (!('IntersectionObserver' in window)) return;
  var inPage = links.filter(function (a) { return a.getAttribute('href').charAt(0) === '#'; });
  var byId = {};
  inPage.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      inPage.forEach(function (a) { a.removeAttribute('aria-current'); });
      var link = byId[entry.target.id];
      if (!link) return;
      link.setAttribute('aria-current', 'location');
      // A sub-heading also marks its parent section.
      var sub = link.closest('.nav-sub');
      var parent = sub && sub.previousElementSibling;
      if (parent && inPage.indexOf(parent) !== -1) parent.setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  Object.keys(byId).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
