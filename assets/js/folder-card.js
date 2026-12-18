/**
 * WorkCard — one selected-work tile from projectData + the #folder-template.
 */
window.FolderCard = (function () {
  'use strict';

  var template = null;

  function fill(root, selector, value) {
    var node = root.querySelector(selector);
    if (node && value != null) node.textContent = value;
    return node;
  }

  function create(project, position, total) {
    template = template || document.getElementById('folder-template');
    var slot = template.content.firstElementChild.cloneNode(true);
    var link = slot.querySelector('[data-folder]');
    var title = project.cardTitle || project.title;
    var caption = project.cardCaption || project.coverTag || project.category || '';

    slot.dataset.position = String(position);
    slot.style.setProperty('--enter-index', String(position));

    link.href = '#project-study';
    var label = title + '. ' + caption + '. ';
    label += 'Open project screen. ';
    label += 'Project ' + (position + 1) + ' of ' + total + '.';
    link.setAttribute('aria-label', label);
    link.setAttribute('aria-expanded', 'false');
    link.setAttribute('aria-controls', 'project-study');

    fill(slot, '.work-card__title', title);
    fill(slot, '.work-card__caption', caption);
    if (project.bentoTone) {
      slot.dataset.tone = project.bentoTone;
      link.dataset.tone = project.bentoTone;
    }

    if (project.studyTemplate === 'cbx300') link.classList.add('work-card--sme');

    var image = slot.querySelector('.work-card__img');
    var lightCard = project.cardImage || project.cover;
    var darkCard = project.cardImageDark || '';
    var html = document.documentElement;
    var mvDark = html.classList.contains('is-multiverse')
      && html.classList.contains('is-dark')
      && !html.classList.contains('is-print');
    var src = (darkCard && mvDark) ? darkCard : lightCard;
    if (image && src) {
      image.src = src;
      image.alt = '';
      if (darkCard) {
        image.dataset.cardLight = lightCard;
        image.dataset.cardDark = darkCard;
        if (project.cardSrcsetDark) image.dataset.cardDarkSet = project.cardSrcsetDark;
        if (mvDark && project.cardSrcsetDark) image.srcset = project.cardSrcsetDark;
      }
    }

    var media = slot.querySelector('.work-card__media');
    if (link.classList.contains('work-card--sme') && media) mountSmeBanner(media, smeBannerOn());

    return slot;
  }

  function smeBannerOn() {
    var html = document.documentElement;
    return html.classList.contains('is-multiverse')
      && html.classList.contains('is-dark')
      && !html.classList.contains('is-print');
  }

  function mountSmeBanner(media, show) {
    var banner = media.querySelector('.work-card__banner');
    if (!show) {
      if (banner) banner.remove();
      return;
    }
    if (banner) return;
    banner = document.createElement('span');
    banner.className = 'work-card__banner';
    var kicker = document.createElement('span');
    kicker.className = 'work-card__banner-kicker';
    kicker.textContent = 'SME banking';
    var line = document.createElement('span');
    line.className = 'work-card__banner-line';
    line.textContent = 'For a growing business';
    banner.appendChild(kicker);
    banner.appendChild(line);
    media.appendChild(banner);
  }

  function syncSmeBanners() {
    var show = smeBannerOn();
    document.querySelectorAll('.work-card--sme .work-card__media').forEach(function (media) {
      mountSmeBanner(media, show);
    });
  }

  function createDocked(project) {
    var slot = create(project, 0, 1);
    var link = slot.querySelector('[data-folder]');
    var docked = document.createElement('div');
    docked.className = link.className + ' folder--docked';
    docked.innerHTML = link.innerHTML;
    Object.keys(link.dataset).forEach(function (key) {
      docked.dataset[key] = link.dataset[key];
    });
    return docked;
  }

  return { create: create, createDocked: createDocked, syncSmeBanners: syncSmeBanners };
})();
