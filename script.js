/**
 * MANGALAM HDPE PIPES — JavaScript
 * Handles: Sticky Header, Carousel + Zoom, FAQ Accordion,
 *           Industry Slider, Manufacturing Tabs,
 *           Testimonial Slider, Form Validation
 */

(function () {
    'use strict';

    // =====================================================
    // UTILITY
    // =====================================================
    function qs(sel, ctx) { return (ctx || document).querySelector(sel); }
    function qsa(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }
    function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); }

    // =====================================================
    // 1. STICKY HEADER
    // =====================================================
    (function initStickyHeader() {
        const header = qs('#siteHeader');
        const hero = qs('#hero');
        if (!header || !hero) return;

        let lastY = 0;

        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    header.classList.remove('hidden', 'scrolled');
                } else {
                    header.classList.add('scrolled');
                }
            },
            { threshold: 0, rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }
        );
        obs.observe(hero);

        // Hide on scroll-down, show on scroll-up (only when past hero)
        on(window, 'scroll', () => {
            const y = window.scrollY;
            const heroBottom = hero.offsetTop + hero.offsetHeight;
            if (y > heroBottom) {
                if (y > lastY + 4) {
                    header.classList.add('hidden');
                } else if (y < lastY - 4) {
                    header.classList.remove('hidden');
                }
            }
            lastY = y;
        }, { passive: true });
    })();

    // =====================================================
    // 2. MOBILE NAV TOGGLE
    // =====================================================
    (function initMobileNav() {
        const toggle = qs('#navToggle');
        const overlay = qs('#mobileNavOverlay');
        if (!toggle || !overlay) return;

        function close() {
            toggle.classList.remove('open');
            overlay.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        on(toggle, 'click', () => {
            const isOpen = overlay.classList.toggle('open');
            toggle.classList.toggle('open', isOpen);
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        qsa('.mobile-nav-link').forEach(link => on(link, 'click', close));
        on(overlay, 'click', e => { if (e.target === overlay) close(); });
    })();

    // =====================================================
    // 3. IMAGE CAROUSEL + ZOOM
    // =====================================================
    (function initCarousel() {
        const IMAGES = [
            'images/hdpe_pipe_hero.png',
            'images/hdpe_pipe_product2.png',
            'images/hdpe_pipe_product3.png',
            'images/manufacturing_process.png'
        ];

        const mainContainer = qs('#carouselMain');
        const mainImg = qs('#mainCarouselImg');
        const thumbsEl = qs('#carouselThumbs');
        const prevBtn = qs('#carouselPrev');
        const nextBtn = qs('#carouselNext');
        const zoomLens = qs('#zoomLens');
        const zoomResult = qs('#zoomResult');

        if (!mainImg) return;

        let currentIdx = 0;
        const thumbs = qsa('.thumb', thumbsEl);

        function goTo(idx) {
            currentIdx = (idx + IMAGES.length) % IMAGES.length;

            // Fade-swap main image
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = IMAGES[currentIdx];
                mainImg.alt = thumbs[currentIdx] ? thumbs[currentIdx].alt : 'Product image';
                mainImg.style.opacity = '1';
            }, 200);

            // Update thumbnails
            thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIdx));
        }

        // Button clicks
        on(prevBtn, 'click', () => goTo(currentIdx - 1));
        on(nextBtn, 'click', () => goTo(currentIdx + 1));

        // Thumb clicks
        thumbs.forEach((t, i) => {
            on(t, 'click', () => goTo(i));
        });

        // Keyboard navigation
        on(document, 'keydown', e => {
            if (e.key === 'ArrowRight') goTo(currentIdx + 1);
            if (e.key === 'ArrowLeft') goTo(currentIdx - 1);
        });

        // ---------- ZOOM ----------
        let zoomReady = false;
        const zoomImg = new Image();

        function setupZoom(src) {
            zoomReady = false;
            zoomImg.onload = () => { zoomReady = true; };
            zoomImg.src = src;
        }
        setupZoom(IMAGES[0]);
        mainImg.addEventListener('load', () => setupZoom(mainImg.src));

        on(mainContainer, 'mouseenter', () => {
            if (!zoomReady) return;
            zoomLens.style.display = 'block';
            // Build zoom result image
            zoomResult.innerHTML = '';
            const zImg = new Image();
            zImg.src = mainImg.src;
            zImg.style.position = 'absolute';
            zoomResult.appendChild(zImg);
            zoomResult.style.display = 'block';
        });

        on(mainContainer, 'mouseleave', () => {
            zoomLens.style.display = 'none';
            zoomResult.style.display = 'none';
        });

        on(mainContainer, 'mousemove', e => {
            if (!zoomReady) return;
            const rect = mainContainer.getBoundingClientRect();
            const lensSize = 120;
            const zoomFactor = 2.5;

            // Clamp lens position
            let lx = e.clientX - rect.left - lensSize / 2;
            let ly = e.clientY - rect.top - lensSize / 2;
            lx = Math.max(0, Math.min(lx, rect.width - lensSize));
            ly = Math.max(0, Math.min(ly, rect.height - lensSize));

            zoomLens.style.left = lx + 'px';
            zoomLens.style.top = ly + 'px';

            // Position background in zoomResult
            const resImg = zoomResult.querySelector('img');
            if (resImg) {
                resImg.style.width = rect.width * zoomFactor + 'px';
                resImg.style.height = rect.height * zoomFactor + 'px';
                resImg.style.left = -(lx * zoomFactor) + 'px';
                resImg.style.top = -(ly * zoomFactor) + 'px';
            }
        });
    })();

    // =====================================================
    // 4. FAQ ACCORDION
    // =====================================================
    (function initFAQ() {
        const items = qsa('.faq-item', qs('#faqList'));
        if (!items.length) return;

        items.forEach(item => {
            const btn = qs('.faq-question', item);
            const ans = qs('.faq-answer', item);
            if (!btn || !ans) return;

            on(btn, 'click', () => {
                const isOpen = item.classList.contains('open');

                // Close all
                items.forEach(i => {
                    i.classList.remove('open');
                    const a = qs('.faq-question', i);
                    if (a) a.setAttribute('aria-expanded', 'false');
                });

                // Open clicked if it was closed
                if (!isOpen) {
                    item.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        });
    })();

    // =====================================================
    // 5. INDUSTRY APPLICATION SLIDER
    // =====================================================
    (function initAppSlider() {
        const track = qs('#appSliderTrack');
        const prevBtn = qs('#appSliderPrev');
        const nextBtn = qs('#appSliderNext');
        if (!track) return;

        const cards = qsa('.app-card', track);
        let currentOffset = 0;
        let cardWidth = 0;
        let visibleCount = 0;
        let maxOffset = 0;
        const GAP = 16;

        function measure() {
            cardWidth = cards[0] ? cards[0].offsetWidth + GAP : 296;
            const vwWidth = track.parentElement.offsetWidth;
            visibleCount = Math.floor(vwWidth / cardWidth) || 1;
            maxOffset = Math.max(0, cards.length - visibleCount);
            currentOffset = Math.min(currentOffset, maxOffset);
            applyTransform();
        }

        function applyTransform() {
            track.style.transform = `translateX(-${currentOffset * cardWidth}px)`;
            if (prevBtn) prevBtn.disabled = currentOffset === 0;
            if (nextBtn) nextBtn.disabled = currentOffset >= maxOffset;
        }

        on(prevBtn, 'click', () => { if (currentOffset > 0) { currentOffset--; applyTransform(); } });
        on(nextBtn, 'click', () => { if (currentOffset < maxOffset) { currentOffset++; applyTransform(); } });

        // Touch drag support
        let startX = 0, isDragging = false;
        on(track, 'touchstart', e => { startX = e.touches[0].clientX; isDragging = true; }, { passive: true });
        on(track, 'touchend', e => {
            if (!isDragging) return;
            isDragging = false;
            const diff = startX - e.changedTouches[0].clientX;
            if (diff > 50) { if (currentOffset < maxOffset) { currentOffset++; applyTransform(); } }
            else if (diff < -50) { if (currentOffset > 0) { currentOffset--; applyTransform(); } }
        });

        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(track.parentElement);
    })();

    // =====================================================
    // 6. MANUFACTURING PROCESS TABS
    // =====================================================
    (function initProcessTabs() {
        const tabs = qsa('.process-tab', qs('#processTabs'));
        const panels = qsa('.process-panel');
        if (!tabs.length) return;

        tabs.forEach(tab => {
            on(tab, 'click', () => {
                const target = tab.dataset.tab;

                // Update tabs
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');

                // Update panels
                panels.forEach(p => {
                    const isTarget = p.id === `tab-${target}`;
                    p.classList.toggle('active', isTarget);
                });
            });
        });
    })();

    // =====================================================
    // 7. TESTIMONIALS SLIDER (auto + dots)
    // =====================================================
    (function initTestimonialsSlider() {
        const wrapper = qs('#testimonialsWrapper');
        const track = qs('#testimonialsTrack');
        const dotsEl = qs('#testimonialDots');
        if (!track || !dotsEl) return;

        const cards = qsa('.testimonial-card', track);
        let current = 0;
        let timer;
        const GAP = 24;

        function getCardW() { return cards[0] ? cards[0].offsetWidth + GAP : 344; }
        function getVisible() {
            const w = wrapper.offsetWidth;
            return Math.max(1, Math.floor(w / getCardW()));
        }

        // Build dots
        cards.forEach((_, i) => {
            const btn = document.createElement('button');
            btn.className = 'dot-btn';
            btn.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
            on(btn, 'click', () => { goTo(i); resetTimer(); });
            dotsEl.appendChild(btn);
        });
        const dotBtns = qsa('.dot-btn', dotsEl);

        function goTo(idx) {
            current = Math.max(0, Math.min(idx, cards.length - 1));
            track.style.transform = `translateX(-${current * getCardW()}px)`;
            dotBtns.forEach((d, i) => d.classList.toggle('active', i === current));
        }

        function next() {
            const vis = getVisible();
            const maxSlide = Math.max(0, cards.length - vis);
            goTo(current >= maxSlide ? 0 : current + 1);
        }

        function resetTimer() {
            clearInterval(timer);
            timer = setInterval(next, 4500);
        }

        // Touch swipe
        let startX = 0;
        on(track, 'touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
        on(track, 'touchend', e => {
            const diff = startX - e.changedTouches[0].clientX;
            if (diff > 50) { next(); resetTimer(); }
            else if (diff < -50) { goTo(Math.max(0, current - 1)); resetTimer(); }
        });

        goTo(0);
        resetTimer();

        const ro = new ResizeObserver(() => goTo(current));
        ro.observe(wrapper);
    })();

    // =====================================================
    // 8. LOGO MARQUEE — pause on focus (a11y)
    // =====================================================
    (function initMarquee() {
        const track = qs('#logosTrack');
        if (!track) return;
        on(track, 'focusin', () => track.style.animationPlayState = 'paused');
        on(track, 'focusout', () => track.style.animationPlayState = 'running');
    })();

    // =====================================================
    // 9. ACTIVE NAV LINK on scroll
    // =====================================================
    (function initScrollSpy() {
        const sections = qsa('section[id]');
        const links = qsa('.nav-link');
        if (!sections.length || !links.length) return;

        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    links.forEach(l => {
                        l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`);
                    });
                }
            });
        }, { threshold: 0.35 });

        sections.forEach(s => obs.observe(s));
    })();

    // =====================================================
    // 10. CONTACT FORM VALIDATION
    // =====================================================
    (function initContactForm() {
        const form = qs('#contactForm');
        const submitBtn = qs('#submitBtn');
        const successEl = qs('#formSuccess');
        if (!form) return;

        function showError(id, msg) {
            const input = qs(`#${id}`);
            const err = qs(`#${id}Error`);
            if (input) input.classList.add('invalid');
            if (err) err.textContent = msg;
        }
        function clearError(id) {
            const input = qs(`#${id}`);
            const err = qs(`#${id}Error`);
            if (input) input.classList.remove('invalid');
            if (err) err.textContent = '';
        }

        // Live clear on input
        qsa('input', form).forEach(inp => {
            on(inp, 'input', () => clearError(inp.id));
        });

        on(form, 'submit', e => {
            e.preventDefault();
            let valid = true;

            // Full Name
            const name = qs('#fullName');
            if (!name || name.value.trim().length < 2) {
                showError('fullName', 'Please enter your full name (min 2 chars).');
                valid = false;
            } else clearError('fullName');

            // Company Name
            const company = qs('#companyName');
            if (!company || company.value.trim().length < 2) {
                showError('companyName', 'Please enter your company name.');
                valid = false;
            } else clearError('companyName');

            // Email
            const email = qs('#emailAddress');
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email || !emailRe.test(email.value.trim())) {
                showError('emailAddress', 'Please enter a valid email address.');
                valid = false;
            } else clearError('emailAddress');

            // Phone
            const phone = qs('#phoneNumber');
            const phoneRe = /^[0-9\s\-\+\(\)]{7,15}$/;
            if (!phone || !phoneRe.test(phone.value.trim())) {
                showError('phoneNumber', 'Please enter a valid phone number.');
                valid = false;
            } else clearError('phoneNumber');

            if (!valid) return;

            // Simulate submission
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending…';

            setTimeout(() => {
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Request Custom Quote';
                if (successEl) successEl.classList.add('show');
                setTimeout(() => successEl && successEl.classList.remove('show'), 5000);
            }, 1200);
        });
    })();

    // =====================================================
    // 11. LAZY LOAD images (native + fallback)
    // =====================================================
    (function initLazyLoad() {
        if ('loading' in HTMLImageElement.prototype) return; // native support

        const imgs = qsa('img[loading="lazy"]');
        if (!('IntersectionObserver' in window)) {
            imgs.forEach(img => { img.src = img.dataset.src || img.src; });
            return;
        }

        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) img.src = img.dataset.src;
                    obs.unobserve(img);
                }
            });
        }, { rootMargin: '200px' });

        imgs.forEach(img => obs.observe(img));
    })();

    // =====================================================
    // 12. SMOOTH SCROLL for anchor links
    // =====================================================
    on(document, 'click', e => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute('href').slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const headerH = qs('#siteHeader') ? qs('#siteHeader').offsetHeight : 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
    });

})();
