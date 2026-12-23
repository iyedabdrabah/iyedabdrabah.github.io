/* ==========================================================================
   Iyed Abedrabbou — Portfolio
   Interactions : navigation mobile, lien actif, apparitions, visionneuse,
   copie de l'email et année dynamique.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------ Année du footer ----------------------------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------- En-tête sticky ----------------------------- */
  var header = doc.getElementById('site-header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* -------------------------------- Navigation -------------------------------- */
  var navToggle = doc.querySelector('.nav-toggle');
  var primaryNav = doc.getElementById('primary-nav');

  function setNavOpen(open) {
    if (!navToggle) return;
    body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      setNavOpen(!body.classList.contains('nav-open'));
    });

    primaryNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNavOpen(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && body.classList.contains('nav-open')) {
        setNavOpen(false);
        navToggle.focus();
      }
    });

    doc.addEventListener('click', function (event) {
      if (!body.classList.contains('nav-open')) return;
      if (event.target.closest('#primary-nav') || event.target.closest('.nav-toggle')) return;
      setNavOpen(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) setNavOpen(false);
    });
  }

  /* ---------------------------- Lien de nav actif ----------------------------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.primary-nav .nav-link'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? doc.querySelector(id) : null;
    })
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    var visibleSections = new Set();
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        // Ordre du document pour garder un lien actif stable.
        for (var i = 0; i < sections.length; i += 1) {
          if (visibleSections.has(sections[i].id)) {
            setActiveLink(sections[i].id);
            break;
          }
        }
        if (visibleSections.size === 0) {
          var nearBottom = window.innerHeight + window.scrollY >= doc.documentElement.scrollHeight - 4;
          if (nearBottom) setActiveLink(sections[sections.length - 1].id);
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* -------------------- Apparition progressive des blocs ---------------------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));

  if (revealEls.length) {
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );

      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* -------------------------------- Visionneuse ------------------------------- */
  var lightbox = doc.getElementById('lightbox');
  var lightboxImg = doc.getElementById('lightbox-img');
  var lightboxCaption = doc.getElementById('lightbox-caption');
  var lightboxCount = doc.getElementById('lightbox-count');
  var lightboxClose = lightbox ? lightbox.querySelector('.lightbox__close') : null;
  var lightboxPrev = lightbox ? lightbox.querySelector('.lightbox__nav--prev') : null;
  var lightboxNext = lightbox ? lightbox.querySelector('.lightbox__nav--next') : null;
  var lightboxLinks = Array.prototype.slice.call(doc.querySelectorAll('a[data-lightbox]'));

  var gallery = [];
  var galleryIndex = 0;
  var lastTrigger = null;

  function setLightboxImage(index) {
    if (!gallery.length) return;
    galleryIndex = (index + gallery.length) % gallery.length;

    var link = gallery[galleryIndex];
    var sourceImg = link.querySelector('img');
    var fullSrc = link.getAttribute('href');
    var alt = sourceImg ? sourceImg.getAttribute('alt') : '';
    var caption = link.getAttribute('data-caption') || alt;

    lightboxImg.src = fullSrc;
    lightboxImg.alt = alt || caption;
    lightboxCaption.textContent = caption;
    lightboxCount.textContent =
      gallery.length > 1
        ? ('0' + (galleryIndex + 1)).slice(-2) + ' / ' + ('0' + gallery.length).slice(-2)
        : '';

    // Précharge les images voisines pour une navigation sans attente.
    if (gallery.length > 1) {
      [1, -1].forEach(function (offset) {
        var neighbor = gallery[(galleryIndex + offset + gallery.length) % gallery.length];
        var preload = new Image();
        preload.src = neighbor.getAttribute('href');
      });
    }
  }

  function openLightbox(link) {
    var name = link.getAttribute('data-gallery') || 'default';
    gallery = lightboxLinks.filter(function (item) {
      return (item.getAttribute('data-gallery') || 'default') === name;
    });
    if (!gallery.length) return;

    galleryIndex = Math.max(0, gallery.indexOf(link));
    lastTrigger = link;

    var multiple = gallery.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multiple;
    if (lightboxNext) lightboxNext.hidden = !multiple;

    setLightboxImage(galleryIndex);

    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
      root.classList.add('modal-open');
    } else {
      // Repli pour les navigateurs sans <dialog> : ouvre l'image dans un onglet.
      window.open(link.getAttribute('href'), '_blank', 'noopener');
    }
  }

  function closeLightbox() {
    if (lightbox && typeof lightbox.close === 'function' && lightbox.open) {
      lightbox.close();
    }
  }

  if (lightbox && lightboxImg && lightboxCaption && lightboxCount) {
    lightboxLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        openLightbox(link);
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', function () {
        setLightboxImage(galleryIndex - 1);
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', function () {
        setLightboxImage(galleryIndex + 1);
      });
    }

    // Clic sur le fond (en dehors de l'image et des contrôles) : fermer.
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener('keydown', function (event) {
      if (gallery.length < 2) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setLightboxImage(galleryIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setLightboxImage(galleryIndex + 1);
      }
    });

    lightbox.addEventListener('close', function () {
      root.classList.remove('modal-open');
      lightboxImg.removeAttribute('src');
      lightboxImg.alt = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      }
      lastTrigger = null;
    });
  }

  /* ------------------------------ Copie de l'email ---------------------------- */
  var copyButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-copy]'));

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var textarea = doc.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-1000px';
      textarea.style.opacity = '0';
      body.appendChild(textarea);
      textarea.select();
      try {
        var ok = doc.execCommand('copy');
        body.removeChild(textarea);
        ok ? resolve() : reject(new Error('copy-failed'));
      } catch (error) {
        body.removeChild(textarea);
        reject(error);
      }
    });
  }

  copyButtons.forEach(function (button) {
    var initialLabel = button.textContent;
    var resetTimer = null;

    button.addEventListener('click', function () {
      copyText(button.getAttribute('data-copy') || '').then(
        function () {
          button.classList.add('is-copied');
          button.textContent = 'Copié';
          button.setAttribute('aria-label', 'Adresse email copiée');
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            button.classList.remove('is-copied');
            button.textContent = initialLabel;
            button.setAttribute('aria-label', 'Copier l’adresse email');
          }, 2200);
        },
        function () {
          button.textContent = 'À copier manuellement';
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(function () {
            button.textContent = initialLabel;
          }, 2600);
        }
      );
    });
  });
})();
