// Résumé popup shared by every page
(function () {
  var dlg = document.createElement('dialog');
  dlg.className = 'resume-modal';
  dlg.setAttribute('aria-label', 'Résumé');
  dlg.innerHTML =
    '<div class="rm-bar"><b>Jiyeon Seo · Résumé</b><div class="rm-actions">' +
    '<a class="btn sm" href="resume.pdf" target="_blank" rel="noopener">Open PDF ↗</a>' +
    '<button class="rm-close" type="button" aria-label="Close">✕</button></div></div>' +
    '<div class="rm-body"><img src="resume.jpg" alt="Résumé of Jiyeon Seo" loading="lazy"></div>';
  document.body.appendChild(dlg);

  document.querySelectorAll('.js-resume').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!dlg.showModal) return; // very old browsers just open the PDF
      e.preventDefault();
      dlg.showModal();
    });
  });
  dlg.querySelector('.rm-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
})();

// YouTube: play inside the page on the live site; on a local file the link opens YouTube instead
(function () {
  if (!/^https?:$/.test(location.protocol)) return;
  document.querySelectorAll('.yt[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
      f.title = a.dataset.title || 'YouTube video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      a.replaceWith(f);
    });
  });
})();
