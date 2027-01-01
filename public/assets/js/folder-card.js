/**
 * One comic page per project, from projectData + the #folder-template.
 * Styles: card-art.css. The page turn: work-book.js.
 */
window.FolderCard = (function () {
  'use strict';

  var IMG = 'assets/img/';
  /* Left: someone using it, saying what the project is about. Right: the real screens as comic panels,
     always at full width. Each shot: [file, the part kept when the frame is too short for all of it, the screen's
     own ground, which carries on below it when the frame is taller].
     devices: the screens sit in a laptop and two phones, each cut to one part of the screen (is-foot: the lower part).
     The drawings (comic/story-*.svg) keep the people on the right, so the words always have the left. */
  var ART = {
    sme: { says: ['Look how this', 'banking app adapts', 'as my business', 'grows.'], devices: true, shots: [['sme/open-dashboard-3.webp', '', '', 'is-laptop'], ['sme/s04-grow-1-home-3.webp', '', '', 'is-phone'], ['sme/s03-ch3-phone-slide-to-approve.webp', '', '', 'is-phone is-foot']] },
    plootus: { says: ['Look how I set', 'the rules and', 'the agent books', 'the meetings.'], devices: true, shots: [['plootus/d-cso.webp', '', '', 'is-laptop'], ['plootus/m-setup.webp', '', '', 'is-phone'], ['plootus/m-funnel.webp', '', '', 'is-phone is-foot']] },
    workflow: { says: ['Look how AI', 'solves a problem', 'in 7 steps, and', 'a person approves.'], shots: [['aiworkflow/real-sme-row.webp', '0 78%', 'linear-gradient(90deg, #87908d 15.6%, #909399 0)'], ['aiworkflow/real-sme-parts.webp', '50% 50%', '', 'is-whole']] }
  };

  function part(className, host) {
    var node = document.createElement('span');
    node.className = className;
    host.appendChild(node);
    return node;
  }

  function picture(src, host, later) {
    var img = document.createElement('img');
    img.alt = '';
    img.decoding = 'async';
    if (later) img.dataset.src = src;   // home.js loads it once the cover is up
    else img.src = src;
    host.appendChild(img);
    return img;
  }

  function create(project, position, total, later) {
    var slot = document.getElementById('folder-template').content.firstElementChild.cloneNode(true);
    var link = slot.querySelector('[data-folder]');
    var title = project.cardTitle || project.title;
    var art = ART[project.slug];

    link.dataset.project = project.slug;
    var read = slot.querySelector('.comic-page__cta');
    read.setAttribute('href', '#' + (project.address || 'project-study'));
    read.setAttribute('aria-label', 'Read the ' + title + ' chapter');
    var skip = slot.querySelector('.comic-page__skip');
    if (project.skip) {
      skip.setAttribute('href', '#' + project.skip[0]);
      skip.dataset.go = project.skip[0];
      skip.textContent = 'Skip to ' + project.skip[1];
    } else skip.remove();
    slot.querySelector('.comic-page__title').textContent = title;
    slot.querySelector('.comic-page__line').textContent = project.blurb;

    var story = slot.querySelector('.comic-page__story');
    picture(IMG + 'comic/story-' + project.slug + '.svg?v=skin3', part('story__art', story), later);
    var says = part('scene__says', story);
    art.says.forEach(function (line) { part('scene__line', says).textContent = line; });
    part('comic-shot__cap', story).textContent = 'Chapter ' + (position + 1) + ' \u00b7 ' + project.cardCaption.split(' \u00b7 ')[0];

    var scene = slot.querySelector('.comic-page__art');
    scene.classList.add('is-shots');
    if (art.devices) scene.classList.add('has-devices');
    art.shots.forEach(function (shot) {
      var frame = part('art-shot' + (shot[3] ? ' ' + shot[3] : ''), scene);
      var img = picture(IMG + shot[0], art.devices ? part('device', frame) : frame, later);
      img.style.objectPosition = shot[1];
      if (shot[2]) frame.style.setProperty('--below', shot[2]);
    });
    return slot;
  }

  return { create: create };
})();
