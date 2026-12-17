/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');

/*===== MENU SHOW =====*/
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/*===== MENU HIDDEN =====*/
if (navClose && navMenu) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link');

const linkAction = () => {
    if (navMenu) {
        navMenu.classList.remove('show-menu');
    }
};
navLink.forEach((n) => n.addEventListener('click', linkAction));

/*=============== SWIPER PROJECTS ===============*/
let swiperProjects = null;
if (typeof Swiper !== 'undefined' && document.querySelector('.projects__container')) {
    swiperProjects = new Swiper('.projects__container', {
        speed: 0, // Animação do carrossel desativada
        loop: true,
        spaceBetween: 24,

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
        },
        breakpoints: {
            1200: {
                slidesPerView: 2,
                spaceBetween: -56,
            },
        },
        mousewheel: true,
        keyboard: true,
    });
}

/*=============== SWIPER HERO ===============*/
let swiperHero = null;
if (typeof Swiper !== 'undefined' && document.querySelector('.hero__swiper')) {
    swiperHero = new Swiper('.hero__swiper', {
        loop: true,
        speed: 700,
        grabCursor: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.hero__swiper .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.hero__swiper .swiper-button-next',
            prevEl: '.hero__swiper .swiper-button-prev',
        },
    });
}

/*=============== EMAIL JS ===============*/
const contactForm = document.getElementById('contact-form'),
    contactName = document.getElementById('contact-name'),
    contactEmail = document.getElementById('contact-email'),
    contactProject = document.getElementById('contact-project'),
    contactMessage = document.getElementById('contact-message');

const sendEmail = (e) => {
    e.preventDefault();

    if (contactName.value === '' || contactEmail.value === '' || contactProject.value === '') {
        contactMessage.classList.remove('color-blue');
        contactMessage.classList.add('color-red');
        contactMessage.textContent = 'Preencha todos os campos 📩';
    } else {
        emailjs
            .sendForm('service_kwfa03o', 'template_ameobvn', '#contact-form', 'TVb8xwIShsRaRy9Gh')
            .then(
                () => {
                    contactMessage.classList.remove('color-red');
                    contactMessage.classList.add('color-blue');
                    contactMessage.textContent = 'Mensagem enviada ✅';
                    setTimeout(() => {
                        contactMessage.textContent = '';
                    }, 5000);
                },
                (error) => {
                    console.error('Erro no envio via EmailJS:', error);
                    alert('Opa! Algo deu errado, tente novamente...');
                }
            );

        contactName.value = '';
        contactEmail.value = '';
        contactProject.value = '';
    }
};

if (contactForm) {
    contactForm.addEventListener('submit', sendEmail);
}

/*=============== SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUpEl = document.getElementById('scroll-up');
    if (scrollUpEl) {
        window.scrollY >= 350
            ? scrollUpEl.classList.add('show-scroll')
            : scrollUpEl.classList.remove('show-scroll');
    }
};
window.addEventListener('scroll', scrollUp);

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
    const header = document.getElementById('header');
    if (header) {
        window.scrollY >= 50
            ? header.classList.add('bg-header')
            : header.classList.remove('bg-header');
    }
};
window.addEventListener('scroll', scrollHeader);

/*=============== DARK LIGHT THEME ===============*/
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'ri-sun-line';

if (themeButton) {
    const selectedTheme = localStorage.getItem('selected-theme');
    const selectedIcon = localStorage.getItem('selected-icon');

    const getCurrentTheme = () => (document.body.classList.contains(darkTheme) ? 'dark' : 'light');
    const getCurrentIcon = () => (themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line');

    if (selectedTheme) {
        document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
        themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme);
    }

    themeButton.addEventListener('click', () => {
        document.body.classList.toggle(darkTheme);
        themeButton.classList.toggle(iconTheme);
        localStorage.setItem('selected-theme', getCurrentTheme());
        localStorage.setItem('selected-icon', getCurrentIcon());
    });
}

/*=============== EXTENSÃO: STATUS AUTOMÁTICO, INSCRIÇÕES E FILTROS ===============*/
(function () {
    const list = document.getElementById('ext-list');
    if (!list) return;

    const COURSE_EVENT_PORTAL_URL =
        'https://sigaa.ufrn.br/sigaa/public/servicos_digitais/extensao/loginCursosEventosExtensao.jsf';

    const yearSelect = document.getElementById('ext-filter-year');
    const typeSelect = document.getElementById('ext-filter-type');
    const statusSelect = document.getElementById('ext-filter-status');
    const resetBtn = document.getElementById('ext-filter-reset');
    const countEl = document.getElementById('ext-results-count');
    const emptyEl = document.getElementById('ext-empty');
    const cards = Array.from(list.querySelectorAll('.ext-card'));

    // Converte DD/MM/AAAA ou AAAA-MM-DD para início (00:00:00) ou fim (23:59:59) do dia local
    function parseLocalDate(dateStr, endOfDay = false) {
        if (!dateStr) return null;
        const clean = dateStr.trim();

        let year, month, day;
        const isoMatch = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        const brMatch = clean.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

        if (isoMatch) {
            year = Number(isoMatch[1]);
            month = Number(isoMatch[2]) - 1;
            day = Number(isoMatch[3]);
        } else if (brMatch) {
            day = Number(brMatch[1]);
            month = Number(brMatch[2]) - 1;
            year = Number(brMatch[3]);
        } else {
            return null;
        }

        return endOfDay
            ? new Date(year, month, day, 23, 59, 59, 999)
            : new Date(year, month, day, 0, 0, 0, 0);
    }

    // Obtém datas de início e fim a partir de data-start-date/data-end-date ou de "Período:"
    function getPeriodDates(card) {
        const metaSpans = Array.from(card.querySelectorAll('.ext-card__meta span'));
        const periodSpan = metaSpans.find((el) => /per[ií]odo/i.test(el.textContent));
        const sourceText = periodSpan
            ? periodSpan.textContent
            : (card.querySelector('.ext-card__meta')?.textContent || '');
        const foundDates = sourceText.match(/\d{2}\/\d{2}\/\d{4}/g) || [];

        const startDate = card.dataset.startDate
            ? parseLocalDate(card.dataset.startDate, false)
            : (foundDates.length > 0 ? parseLocalDate(foundDates[0], false) : null);

        const endDate = card.dataset.endDate
            ? parseLocalDate(card.dataset.endDate, true)
            : (foundDates.length > 0 ? parseLocalDate(foundDates[foundDates.length - 1], true) : null);

        return { startDate, endDate };
    }

    function getCoordinatorName(card) {
        const metaSpans = Array.from(card.querySelectorAll('.ext-card__meta span'));
        const coordSpan = metaSpans.find((el) => /coordena[cç][aã]o/i.test(el.textContent));
        if (!coordSpan) return '';
        return coordSpan.textContent.replace(/.*coordena[cç][aã]o\s*:\s*/i, '').trim();
    }

    function setStatusBadge(card, status) {
        const badge = card.querySelector('.ext-card__top > .ext-badge');
        if (!badge) return;

        if (status === 'concluido') {
            badge.className = 'ext-badge ext-badge--done';
            badge.innerHTML = '<i class="ri-checkbox-circle-line"></i> Concluído';
        } else if (status === 'inscricoes-abertas') {
            badge.className = 'ext-badge ext-badge--open';
            badge.innerHTML = '<i class="ri-checkbox-blank-circle-fill"></i> Inscrições abertas';
        } else if (status === 'em-andamento') {
            badge.className = 'ext-badge ext-badge--ongoing';
            badge.innerHTML = '<i class="ri-loader-4-line"></i> Em andamento';
        }
    }

    // Cria automaticamente o bloco de inscrição para novos cards ativos caso não exista no HTML
    function buildEnrollElement(card) {
        const type = card.dataset.type;
        const box = document.createElement('div');
        box.className = 'ext-card__enroll';

        const title = document.createElement('h4');
        title.className = 'ext-card__enroll-title';

        const steps = document.createElement('ol');
        steps.className = 'ext-card__enroll-steps';

        if (type === 'projeto') {
            title.innerHTML = '<i class="ri-folder-3-line"></i> Inscrição em projeto ativo';

            const step1 = document.createElement('li');
            step1.innerHTML = 'Acesse o <strong>SIGAA</strong> da UFRN.';

            const step2 = document.createElement('li');
            step2.innerHTML = 'Vá em <strong>Bolsas &gt; Oportunidades de Bolsas</strong>.';

            const step3 = document.createElement('li');
            step3.append('Pesquise pelo ');
            const projStrong = document.createElement('strong');
            projStrong.textContent = 'nome do projeto';
            step3.append(projStrong, ' ou pelo ');
            const profStrong = document.createElement('strong');
            profStrong.textContent = 'nome do professor';
            step3.append(profStrong, ' responsável');

            const coord = getCoordinatorName(card);
            if (coord) {
                step3.append(' (');
                const em = document.createElement('em');
                em.textContent = coord;
                step3.append(em, ')');
            }
            step3.append('.');

            steps.append(step1, step2, step3);
            box.append(title, steps);
        } else {
            const label = type === 'evento' ? 'Inscrição no evento' : 'Inscrição no curso';
            title.innerHTML = `<i class="ri-graduation-cap-line"></i> ${label}`;

            const step1 = document.createElement('li');
            step1.textContent = 'Acesse o portal público de cursos e eventos de extensão.';

            const step2 = document.createElement('li');
            step2.innerHTML = 'Entre com sua conta <strong>GOV</strong>.';

            const step3 = document.createElement('li');
            step3.innerHTML = 'Vá em <strong>Inscrições Abertas</strong>.';

            const link = document.createElement('a');
            link.href = COURSE_EVENT_PORTAL_URL;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = 'ext-card__link';
            link.innerHTML = 'Acessar portal de cursos e eventos <i class="ri-external-link-line"></i>';

            steps.append(step1, step2, step3);
            box.append(title, steps, link);
        }

        return box;
    }

    function toggleEnrollment(card, show) {
        let enrollBox = card.querySelector('.ext-card__enroll');

        if (show) {
            if (!enrollBox) {
                enrollBox = buildEnrollElement(card);
                const anchor = card.querySelector('.ext-card__actions') || card.querySelector('.ext-card__details');
                if (anchor) {
                    card.insertBefore(enrollBox, anchor);
                } else {
                    card.appendChild(enrollBox);
                }
            }
            enrollBox.hidden = false;
        } else if (enrollBox) {
            enrollBox.hidden = true;
        }

        // Oculta links diretos do portal que estejam fora do bloco de inscrição (se houver)
        const portalLinks = card.querySelectorAll('a[href*="loginCursosEventosExtensao.jsf"]');
        portalLinks.forEach((link) => {
            if (enrollBox && enrollBox.contains(link)) return;
            link.hidden = !show;
        });

        const actions = card.querySelector('.ext-card__actions');
        if (actions) {
            const hasVisibleChild = Array.from(actions.children).some((child) => !child.hidden);
            actions.hidden = !hasVisibleChild;
        }
    }

    function updateStatusesAndEnrollment() {
        const now = new Date();

        cards.forEach((card) => {
            const type = card.dataset.type;
            let status = card.dataset.status;
            const { startDate, endDate } = getPeriodDates(card);

            // 1. Passou da data de término -> vira "concluido"
            if (status !== 'concluido' && endDate && now > endDate) {
                status = 'concluido';
                card.dataset.status = 'concluido';
                setStatusBadge(card, 'concluido');
            }

            // 2. Define exibição da área de inscrição por tipo e prazo
            let canEnroll = false;

            if (status === 'concluido') {
                canEnroll = false;
            } else if (type === 'projeto') {
                // Projeto ativo: inscrição sempre disponível enquanto não concluir
                canEnroll = true;
            } else {
                // Curso ou evento: inscrição apenas antes da data de início
                // (ou até data-enroll-end, caso você informe uma data limite diferente)
                const hasCustomEnrollEnd = Boolean(card.dataset.enrollEnd);
                const cutoff = hasCustomEnrollEnd
                    ? parseLocalDate(card.dataset.enrollEnd, true)
                    : startDate;

                if (cutoff) {
                    canEnroll = hasCustomEnrollEnd ? (now <= cutoff) : (now < cutoff);

                    if (!canEnroll && status === 'inscricoes-abertas') {
                        status = 'em-andamento';
                        card.dataset.status = 'em-andamento';
                        setStatusBadge(card, 'em-andamento');
                    } else if (canEnroll && status === 'em-andamento') {
                        status = 'inscricoes-abertas';
                        card.dataset.status = 'inscricoes-abertas';
                        setStatusBadge(card, 'inscricoes-abertas');
                    }
                } else {
                    canEnroll = status === 'inscricoes-abertas';
                }
            }

            toggleEnrollment(card, canEnroll);
        });
    }

    function applyFilters() {
        const year = yearSelect ? yearSelect.value : 'all';
        const type = typeSelect ? typeSelect.value : 'all';
        const status = statusSelect ? statusSelect.value : 'all';
        let visible = 0;

        cards.forEach((card) => {
            const matchYear = year === 'all' || card.dataset.year === year;
            const matchType = type === 'all' || card.dataset.type === type;
            const matchStatus = status === 'all' || card.dataset.status === status;
            const show = matchYear && matchType && matchStatus;

            card.hidden = !show;
            if (show) visible++;
        });

        const total = cards.length;
        const noun = visible === 1 ? 'ação' : 'ações';
        if (countEl) countEl.textContent = `Exibindo ${visible} de ${total} ${noun}`;

        if (emptyEl) {
            emptyEl.hidden = visible > 0;
        }

        if (resetBtn) {
            resetBtn.disabled = year === 'all' && type === 'all' && status === 'all';
        }
    }

    [yearSelect, typeSelect, statusSelect].forEach((select) => {
        if (select) select.addEventListener('change', applyFilters);
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            if (yearSelect) yearSelect.value = 'all';
            if (typeSelect) typeSelect.value = 'all';
            if (statusSelect) statusSelect.value = 'all';
            applyFilters();
        });
    }

    updateStatusesAndEnrollment();
    applyFilters();
})();