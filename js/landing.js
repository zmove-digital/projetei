(function () {
    'use strict';

    var WHATSAPP_NUMBER = '5551989923636';

    /* Determinado com o rótulo (label) da conversão "WhatsApp - Lead".
       Crie-a em Google Ads > Metas > Conversões > Nova conversão e cole aqui
       a parte após a barra (ex.: TE0000abcd). */
    var WHATSAPP_CONVERSION_LABEL = 'G4o9CPaY4fAcEICukrhE';
    var STORAGE_KEY = 'projetei_utm';

    var getStoredUtm = function () {
        try {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) { return null; }
    };

    var captureUtm = function () {
        try {
            var q = window.location.search || '';
            if (!q || !window.localStorage) return;
            var params = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
            var found = {};
            var any = false;
            params.forEach(function (p) {
                var m = new RegExp('[?&]' + p + '=([^&]+)').exec(q);
                if (m && m[1]) { found[p] = decodeURIComponent(m[1].replace(/\+/g, ' ')); any = true; }
            });
            if (any) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
        } catch (e) {}
    };

    var sourceLine = function () {
        var u = getStoredUtm();
        if (!u) return '';
        var parts = [];
        if (u.utm_medium) parts.push(u.utm_medium);
        if (u.utm_source) parts.push(u.utm_source);
        if (u.utm_campaign) parts.push(u.utm_campaign);
        if (!parts.length && (u.gclid || u.fbclid)) parts.push('anúncio online');
        if (!parts.length) return '';
        return '\n[Origem: ' + parts.join(' / ') + ']';
    };

    captureUtm();

    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    var navbar = document.getElementById('navbar');
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    /* Contador de travas de rolagem: menu e lightbox podem coexistir sem
       devolver a rolagem cedo demais ao fechar apenas um deles. */
    var scrollLocks = 0;
    var lockScroll = function () {
        scrollLocks += 1;
        document.body.style.overflow = 'hidden';
    };
    var unlockScroll = function () {
        scrollLocks = Math.max(0, scrollLocks - 1);
        if (scrollLocks === 0) document.body.style.overflow = '';
    };

    var onScroll = function () {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var menuLabel = function (key) {
        var english = (document.documentElement.getAttribute('lang') || '').toLowerCase() === 'en';
        return english
            ? { open: 'Open menu', close: 'Close menu' }[key]
            : { open: 'Abrir menu', close: 'Fechar menu' }[key];
    };

    var closeMenu = function (returnFocus) {
        if (!navToggle || !navLinks) return;
        var wasOpen = navLinks.classList.contains('active');
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', menuLabel('open'));
        if (wasOpen) unlockScroll();
        if (wasOpen && returnFocus) navToggle.focus();
    };

    var openMenu = function () {
        if (!navToggle || !navLinks) return;
        navLinks.classList.add('active');
        navToggle.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', menuLabel('close'));
        lockScroll();
        var firstLink = navLinks.querySelector('a');
        if (firstLink) firstLink.focus();
    };

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            if (navLinks.classList.contains('active')) closeMenu(false);
            else openMenu();
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { closeMenu(false); });
        });

        document.addEventListener('keydown', function (e) {
            if (!navLinks.classList.contains('active')) return;
            if (e.key === 'Escape') { closeMenu(true); return; }
            if (e.key !== 'Tab') return;
            var links = Array.prototype.filter.call(
                navLinks.querySelectorAll('a[href]'),
                function (el) { return el.offsetParent !== null; }
            );
            if (!links.length) return;
            var first = links[0];
            var last = links[links.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });
    }

    window.addEventListener('resize', function () {
        if (window.innerWidth > 1200) closeMenu(false);
    });

    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el, index) {
        el.style.transitionDelay = (index % 4) * 0.08 + 's';
        revealObserver.observe(el);
    });

    var countersAnimated = false;
    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                animateCounters();
                counterObserver.disconnect();
            }
        });
    }, { threshold: 0.4 });

    function animateCounters() {
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.querySelectorAll('[data-target]').forEach(function (el) {
            var target = parseInt(el.getAttribute('data-target'), 10);
            var suffix = el.getAttribute('data-suffix') || '';

            if (reduceMotion || !window.requestAnimationFrame) {
                el.textContent = target + suffix;
                return;
            }

            var duration = 1600;
            var start = null;

            function step(ts) {
                if (!start) start = ts;
                var progress = Math.min((ts - start) / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(target * eased) + suffix;
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        });
    }

    var statsBar = document.querySelector('.stats-bar');
    if (statsBar) counterObserver.observe(statsBar);

    document.querySelectorAll('.faq-item').forEach(function (item) {
        var q = item.querySelector('.faq-q');
        var a = item.querySelector('.faq-a');
        if (!q || !a) return;
        q.addEventListener('click', function () {
            var isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(function (other) {
                other.classList.remove('open');
                other.querySelector('.faq-a').style.maxHeight = null;
                other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                a.style.maxHeight = a.scrollHeight + 'px';
                q.setAttribute('aria-expanded', 'true');
            }
        });
    });

    var recalcFaq = function () {
        var open = document.querySelector('.faq-item.open .faq-a');
        if (open) open.style.maxHeight = open.scrollHeight + 'px';
    };
    window.addEventListener('resize', recalcFaq);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(recalcFaq);

    var testerStage = document.getElementById('testerStage');
    var testerSlides = testerStage ? testerStage.querySelectorAll('.tester-slide') : [];
    var testerThumbsWrap = document.getElementById('testerThumbs');
    var testerThumbs = testerThumbsWrap ? testerThumbsWrap.querySelectorAll('.tester-thumb') : [];
    var testerCurrent = document.getElementById('testerCurrent');
    var testerTotal = document.getElementById('testerTotal');
    var testerIdx = 0;

    if (testerTotal) testerTotal.textContent = String(testerSlides.length).padStart(2, '0');
    var pad2 = function (n) { return String(n).padStart(2, '0'); };

    var goSlide = function (n) {
        if (!testerSlides.length) return;
        testerIdx = (n + testerSlides.length) % testerSlides.length;
        testerSlides.forEach(function (slide, k) {
            slide.classList.toggle('active', k === testerIdx);
        });
        Array.prototype.forEach.call(testerThumbs, function (thumb, k) {
            thumb.classList.toggle('active', k === testerIdx);
            if (k === testerIdx && thumb.scrollIntoView) {
                thumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        });
        if (testerCurrent) testerCurrent.textContent = pad2(testerIdx + 1);
    };

    var prevBtn = document.getElementById('testerPrev');
    var nextBtn = document.getElementById('testerNext');

    if (prevBtn) prevBtn.addEventListener('click', function () { goSlide(testerIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goSlide(testerIdx + 1); });

    Array.prototype.forEach.call(testerThumbs, function (thumb) {
        thumb.addEventListener('click', function () {
            goSlide(parseInt(thumb.getAttribute('data-index'), 10));
        });
    });

    var swipeX = null;

    if (testerStage) {
        testerStage.addEventListener('pointerdown', function (e) {
            swipeX = e.clientX;
        });
        testerStage.addEventListener('pointerup', function (e) {
            if (swipeX === null) return;
            var dx = e.clientX - swipeX;
            swipeX = null;
            if (Math.abs(dx) > 45) {
                goSlide(testerIdx + (dx < 0 ? 1 : -1));
            }
        });
        testerStage.addEventListener('pointerleave', function () {
            swipeX = null;
        });
    }

    document.addEventListener('keydown', function (e) {
        if (!testerStage || e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        if (lightbox && lightbox.classList.contains('open')) return;
        var tag = (e.target && e.target.tagName) || '';
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable)) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        var rect = testerStage.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
            goSlide(testerIdx + (e.key === 'ArrowRight' ? 1 : -1));
        }
    });

    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    var lightboxPrev = document.getElementById('lightboxPrev');
    var lightboxNext = document.getElementById('lightboxNext');
    var lightboxClose = document.getElementById('lightboxClose');

    var lastLightboxFocus = null;

    var openLightbox = function (idx) {
        if (!lightbox || !testerSlides.length) return;
        goSlide(idx);
        var slide = testerSlides[testerIdx];
        var img = slide.querySelector('img');
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.alt || '';
        if (!lightbox.classList.contains('open')) {
            lastLightboxFocus = document.activeElement;
            lockScroll();
        }
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        if (lightboxClose) lightboxClose.focus();
    };

    var closeLightbox = function () {
        if (!lightbox || !lightbox.classList.contains('open')) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        unlockScroll();
        if (lastLightboxFocus && lastLightboxFocus.focus) lastLightboxFocus.focus();
        lastLightboxFocus = null;
    };

    var testerZoom = testerStage ? testerStage.querySelector('.tester-zoom') : null;
    if (testerZoom) {
        testerZoom.addEventListener('click', function (e) {
            e.stopPropagation();
            openLightbox(testerIdx);
        });
    }

    if (testerStage) {
        testerStage.addEventListener('click', function (e) {
            if (e.target.closest('.tester-arrow') || e.target.closest('.tester-zoom')) return;
            openLightbox(testerIdx);
        });
    }

    if (lightboxPrev) lightboxPrev.addEventListener('click', function (e) {
        e.stopPropagation();
        openLightbox(testerIdx - 1);
    });
    if (lightboxNext) lightboxNext.addEventListener('click', function (e) {
        e.stopPropagation();
        openLightbox(testerIdx + 1);
    });
    if (lightboxClose) lightboxClose.addEventListener('click', function (e) {
        e.stopPropagation();
        closeLightbox();
    });
    if (lightbox) {
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener('keydown', function (e) {
        if (!lightbox || !lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') { closeLightbox(); return; }
        if (e.key === 'Tab') {
            var focusable = Array.prototype.filter.call(
                lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'),
                function (el) { return el.offsetParent !== null && !el.disabled; }
            );
            if (!focusable.length) return;
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
            return;
        }
        if (e.key === 'ArrowLeft') { openLightbox(testerIdx - 1); return; }
        if (e.key === 'ArrowRight') { openLightbox(testerIdx + 1); }
    });

    var isEnglishPage = (document.documentElement.getAttribute('lang') || '').toLowerCase() === 'en';

    var phoneInput = document.getElementById('whatsapp');
    if (phoneInput && !isEnglishPage) {
        phoneInput.addEventListener('input', function () {
            var digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);
            var formatted = digits;
            if (digits.length > 6) {
                formatted = '(' + digits.slice(0, 2) + ') ' + digits.slice(2, 7) + '-' + digits.slice(7);
            } else if (digits.length > 2) {
                formatted = '(' + digits.slice(0, 2) + ') ' + digits.slice(2);
            } else if (digits.length > 0) {
                formatted = '(' + digits;
            }
            phoneInput.value = formatted;
        });
    }

    var form = document.getElementById('leadForm');
    var success = document.getElementById('formSuccess');

    if (form) {
        var EN_FORM = isEnglishPage;

        var fields = ['nome', 'whatsapp', 'email', 'tipo'].map(function (id) {
            return document.getElementById(id);
        });

        fields.forEach(function (field) {
            if (!field) return;
            field.addEventListener('input', function () {
                field.classList.remove('is-invalid');
                field.removeAttribute('aria-invalid');
            });
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var nome = document.getElementById('nome');
            var whatsapp = document.getElementById('whatsapp');
            var email = document.getElementById('email');
            var tipo = document.getElementById('tipo');

            var valid = true;
            var firstInvalid = null;
            [nome, whatsapp, email, tipo].forEach(function (field) {
                if (!field) return;
                if (!field.value.trim()) {
                    field.classList.add('is-invalid');
                    field.setAttribute('aria-invalid', 'true');
                    if (!firstInvalid) firstInvalid = field;
                    valid = false;
                } else {
                    field.classList.remove('is-invalid');
                    field.removeAttribute('aria-invalid');
                }
            });

            if (!valid) {
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            var digits = whatsapp.value.replace(/\D/g, '');
            var message = EN_FORM
                ? null
                : 'Olá! Me chamo ' + nome.value.trim() +
                    ' e quero começar pelo anteprojeto para ver minha casa em 3D.\n' +
                    'Interesse: ' + tipo.value + '\n' +
                    'E-mail: ' + email.value.trim() + '\n' +
                    'WhatsApp: ' + digits +
                    '\n\nPodemos conversar?';

            if (typeof fbq === 'function') {
                fbq('track', 'Lead', { content_name: 'Formulário', value: 1.0, currency: 'BRL' });
            }
            if (typeof gtag === 'function') {
                gtag('event', 'conversion', { 'send_to': 'AW-18371352320/GT-TNHW6WSW', 'value': 1.0, 'currency': 'BRL' });
            }

            if (EN_FORM) {
                var payload = new FormData(form);
                fetch('https://formsubmit.co/ajax/contato@projetei.com', {
                    method: 'POST',
                    body: payload,
                    headers: { 'Accept': 'application/json' }
                })
                    .then(function (res) {
                        if (!res.ok) throw new Error('FormSubmit error ' + res.status);
                        form.style.display = 'none';
                        success.hidden = false;
                    })
                    .catch(function () {
                        alert('Sorry — something went wrong. Please email us directly at contato@projetei.com');
                    });
            } else {
                form.style.display = 'none';
                success.hidden = false;
                window.open(
                    'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message + sourceLine()),
                    '_blank',
                    'noopener'
                );
            }
        });
    }

    /* Cliques diretos em qualquer link wa.me: registro de intenção de contato
       via WhatsApp (Meta Contact + conversão própria no Google Ads), com
       abertura do link garantida mesmo se o envio do evento travar a página. */
    document.addEventListener('click', function (e) {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var link = e.target && e.target.closest ? e.target.closest('a[href*="wa.me"]') : null;
        if (!link) return;

        var href = link.getAttribute('href') || '';
        var src = sourceLine();
        if (src && !/[?&]text=/.test(href)) {
            href += '?text=' + encodeURIComponent(src.replace(/^\n/, ''));
        }

        e.preventDefault();

        if (typeof fbq === 'function') {
            fbq('track', 'Contact', { content_name: 'WhatsApp', value: 1.0, currency: 'BRL' });
        }

        var opened = false;
        var openWa = function () {
            if (opened) return;
            opened = true;
            window.open(href, '_blank', 'noopener');
        };

        if (typeof gtag === 'function') {
            gtag('event', 'conversion', {
                'send_to': 'AW-18371352320/' + WHATSAPP_CONVERSION_LABEL,
                'value': 1.0,
                'currency': 'BRL',
                'event_callback': openWa
            });
        } else {
            openWa();
        }
        setTimeout(openWa, 800);
    });
})();

/* ---------- Galeria das páginas de projeto (projeto-*.html) ---------- */
(function () {
    var gallery = document.getElementById('projectGallery');
    if (!gallery) return;
    var items = Array.prototype.slice.call(gallery.querySelectorAll('.project-gallery-item'));
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImg');
    if (!lightbox || !lightboxImg || !items.length) return;
    var prev = document.getElementById('lightboxPrev');
    var next = document.getElementById('lightboxNext');
    var lightboxClose = document.getElementById('lightboxClose');
    var cur = 0;
    var lastFocus = null;

    function show() {
        var it = items[cur];
        lightboxImg.src = it.getAttribute('data-full');
        lightboxImg.alt = it.getAttribute('data-alt') || '';
    }

    function open(i) {
        cur = (i + items.length) % items.length;
        show();
        if (!lightbox.classList.contains('open')) {
            lastFocus = document.activeElement;
            document.body.style.overflow = 'hidden';
        }
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        if (lightboxClose) lightboxClose.focus();
    }

    function close() {
        if (!lightbox.classList.contains('open')) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        lastFocus = null;
    }

    gallery.addEventListener('click', function (e) {
        var btn = e.target && e.target.closest ? e.target.closest('.project-gallery-item') : null;
        if (!btn) return;
        open(items.indexOf(btn));
    });
    if (prev) prev.addEventListener('click', function (e) { e.stopPropagation(); open(cur - 1); });
    if (next) next.addEventListener('click', function (e) { e.stopPropagation(); open(cur + 1); });
    if (lightboxClose) lightboxClose.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    if (lightbox) lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) close();
    });
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') { close(); return; }
        if (e.key === 'Tab') {
            var focusable = Array.prototype.filter.call(
                lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'),
                function (el) { return el.offsetParent !== null && !el.disabled; }
            );
            if (!focusable.length) return;
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
            return;
        }
        if (e.key === 'ArrowLeft') open(cur - 1);
        else if (e.key === 'ArrowRight') open(cur + 1);
    });
})();

/* ---------- Guia de financiamento: rastreamento interno de downloads ----------
   Clique dispara uma conversão real no Google Ads (ação "Download — Guia de
   financiamento") e um evento no Meta Pixel, então o número exato de downloads
   fica disponível nos painéis do Google Ads e do Gerenciador de Anúncios para
   seu controle interno. Não há contador público na página. */
(function () {
    var btn = document.getElementById('guiaDownloadBtn');
    if (!btn) return;

    btn.addEventListener('click', function () {
        if (typeof fbq === 'function') {
            fbq('trackCustom', 'DownloadGuiaFinanciamento', { content_name: 'Guia de financiamento imobiliário' });
        }
        if (typeof gtag === 'function') {
            gtag('event', 'conversion', { 'send_to': 'AW-18371352320/2A3WCO30hv8cEICukrhE', 'value': 1.0, 'currency': 'BRL' });
        }
    });
})();

/* ---------- Faixa de etapas (jornada do anteprojeto à casa pronta) ----------
   A trilha e o ponto correm em CSS (24s por volta). Aqui apenas acendemos,
   a cada 4s, a etapa correspondente. */
(function () {
    var journey = document.querySelector('.journey');
    if (!journey) return;

    var steps = journey.querySelectorAll('.journey-step');
    if (steps.length < 2) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var index = 0;
    var timer = null;

    function advance() {
        steps[index].classList.remove('is-active');
        index = (index + 1) % steps.length;
        steps[index].classList.add('is-active');
    }

    function start() {
        if (timer === null) timer = window.setInterval(advance, 4000);
    }

    function stop() {
        if (timer !== null) {
            window.clearInterval(timer);
            timer = null;
        }
    }

    start();
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else start();
    });
})();
