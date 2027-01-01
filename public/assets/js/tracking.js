/**
 * Visitor analytics, on the live site only (local previews and copies send nothing).
 * Google Analytics: visitors, new vs returning, country and city, traffic sources, pages.
 * Microsoft Clarity: click and scroll heatmaps and session replays, from the tanishqbafna.com project.
 * Events: contact_click, resume_download, profile_click, case_read (50 and 90 percent of a case study).
 */
(function () {
  var GA = 'G-4MT5SCYWDG'; // the Firebase project's Analytics ID
  var CLARITY = '1029a6hebcw'; // clarity.microsoft.com > tanishqbafna.com > Settings
  if (location.hostname !== 'tanishqbafna.com') return;

  function load(src) {
    var script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA);
  load('https://www.googletagmanager.com/gtag/js?id=' + GA);

  // Google skips changes after the #, which is how the book moves between chapters, so each new title counts as a view.
  var title = document.title;
  var heading = document.querySelector('title');
  if (heading) new MutationObserver(function () {
    if (document.title === title) return;
    title = document.title;
    window.gtag('event', 'page_view', { page_title: title, page_location: location.href });
    if (window.clarity) window.clarity('set', 'chapter', title); // filter Clarity recordings by chapter
  }).observe(heading, { childList: true });

  // The actions that matter on a portfolio, named the same in both tools.
  function track(name, data) {
    window.gtag('event', name, data);
    if (window.clarity) window.clarity('event', name);
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    if (/^(mailto|tel):/.test(link.href)) track('contact_click', { method: link.href.split(':')[0] });
    else if (/resume\.pdf/.test(link.href)) track('resume_download');
    else if (/linkedin|behance|github/.test(link.hostname)) track('profile_click', { method: link.hostname.replace('www.', '') });
  }, true);

  // How much of a case study people see: half of its pages, then nearly all. Distinct pages, so a jump to the end does not count.
  var books = {};
  document.addEventListener('cbx:page', function (event) {
    var at = event.detail, book = books[at.book] = books[at.book] || { pages: {}, sent: 0 };
    book.pages[at.page] = true;
    var share = Object.keys(book.pages).length / at.of * 100;
    [50, 90].forEach(function (mark) {
      if (share < mark || book.sent >= mark) return;
      book.sent = mark;
      track('case_read', { case_name: at.book, percent: mark });
    });
  });

  if (CLARITY) {
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    load('https://www.clarity.ms/tag/' + CLARITY);
  }
})();
