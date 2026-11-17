/* ============================================================
   script.js — Andika Bramastra Portfolio
   Shared JS: theme toggle + typing animation + about slider
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {

    /* ── Theme Toggle ── */
    (function () {
        var btn  = document.getElementById('themeToggle');
        var html = document.documentElement;
        if (!btn) return;
        btn.addEventListener('click', function () {
            var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        });
    })();

    /* ── Typing Title Animation (section pages) ── */
    var titles = document.querySelectorAll('.typing-title');
    if (titles.length) {
        function typeTitle(el) {
            var text  = el.getAttribute('data-text') || '';
            var speed = 55;
            var token = (el._ttToken = (el._ttToken || 0) + 1);
            el.innerHTML = '';
            var cursor = document.createElement('span');
            cursor.className = 'tt-cursor';
            el.appendChild(cursor);
            var i = 0;
            function next() {
                if (el._ttToken !== token) return;
                if (i >= text.length) {
                    setTimeout(function () {
                        cursor.style.animation  = 'none';
                        cursor.style.opacity    = '0';
                        cursor.style.transition = 'opacity 0.4s ease';
                    }, 1800);
                    return;
                }
                var span = document.createElement('span');
                span.className = 'tt-char';
                if (text.slice(i, i + 5) === '&amp;') { span.textContent = '&'; i += 5; }
                else { span.textContent = text[i]; i++; }
                el.insertBefore(span, cursor);
                setTimeout(next, speed);
            }
            next();
        }
        window.__typeTitle = typeTitle;
        var typedOnce = new WeakSet();
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    typedOnce.add(entry.target);
                    typeTitle(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        titles.forEach(function (el) { observer.observe(el); });

        /* ganti bahasa: ketik ulang judul yang sudah tampil dengan teks baru */
        document.addEventListener('langchange', function (e) {
            if (!e.detail.animate) return;
            titles.forEach(function (el) {
                if (typedOnce.has(el)) typeTitle(el);
            });
        });
    }

    /* ── Hero Typewriter (index.html only) ── */
    var typingEl = document.getElementById("typing-text");
    if (typingEl) {
        var FALLBACK_ROLES = ["AI Enthusiast", "IT Staff", "Front-End Developer", "IoT Enthusiast", "Creative Web Developer"];
        var roleIndex = 0, charIndex = 0, deleting = false;
        function currentRoles() { return (window.I18N && window.I18N.roles()) || FALLBACK_ROLES; }
        document.addEventListener('langchange', function (e) {
            if (e.detail.animate) { charIndex = 0; deleting = false; }
        });
        function typeWriter() {
            var roles = currentRoles();
            var word = roles[roleIndex];
            typingEl.textContent = deleting
                ? word.substring(0, charIndex - 1)
                : word.substring(0, charIndex + 1);
            deleting ? charIndex-- : charIndex++;
            if (!deleting && charIndex > word.length) {
                deleting = true;
                setTimeout(typeWriter, 1500);
                return;
            }
            if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
            setTimeout(typeWriter, deleting ? 60 : 100);
        }
        typeWriter();
    }

    /* ── About Page Image Slider ── */
    var slider = document.getElementById("about-slider");
    if (slider) {
        var images = [
            "assets/images/camera1.jpeg",
            "assets/images/camera2.jpeg",
            "assets/images/rangkaian.jpeg",
            "assets/images/prototype.jpeg",
            "assets/images/design.jpeg",
            "assets/images/final.jpeg"
        ];
        var current = 0;
        setInterval(function () {
            slider.style.opacity = "0";
            setTimeout(function () {
                current = (current + 1) % images.length;
                slider.src = images[current];
                slider.style.opacity = "1";
            }, 400);
        }, 5000);
    }

    /* ── Cert Modal (certification.html only) ── */
    window.openCertModal = function (pdfUrl, title) {
        document.getElementById('certModalTitle').textContent = title;
        document.getElementById('certModalFrame').src = pdfUrl;
        document.getElementById('certModalDownload').href = pdfUrl;
        document.getElementById('certModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeCertModal = function (event) {
        var overlay = document.getElementById('certModal');
        if (!overlay) return;
        if (event && event.target !== overlay) return;
        overlay.classList.remove('active');
        document.getElementById('certModalFrame').src = '';
        document.body.style.overflow = '';
    };

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            var overlay = document.getElementById('certModal');
            if (overlay && overlay.classList.contains('active')) {
                overlay.classList.remove('active');
                document.getElementById('certModalFrame').src = '';
                document.body.style.overflow = '';
            }
        }
    });

});

    /* ── CV Dropdown ── */
    (function () {
        var wrapper = document.getElementById('cvDropdown');
        var btn     = document.getElementById('cvToggleBtn');
        if (!wrapper || !btn) return;

        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = wrapper.classList.toggle('open');
            btn.setAttribute('aria-expanded', isOpen);
        });

        document.addEventListener('click', function (e) {
            if (!wrapper.contains(e.target)) {
                wrapper.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                wrapper.classList.remove('open');
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    })();
