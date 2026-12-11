/* ============================================================
   БЛОК НОВОСТЕЙ С АВТОПРОКРУТКОЙ
   Работает ТОЛЬКО с элементами новостей.
   Логику лидерборда (Js/index.js) не трогает.
   ============================================================ */
(function initNewsTicker() {
    const IDLE_MS = 7000;        // столько секунд никто не трогает экран, и только потом лента листается сама
    const MIN_READ_MS = 10000;   // минимум времени на одну новость
    const MAX_READ_MS = 45000;   // максимум времени на одну новость
    const WORDS_PER_SEC = 3;     // скорость чтения, около 180 слов в минуту

    const NEWS = [
        {
            title: "❄️ ЗИМНЕМУ ЭТАПУ БЫТЬ!",
            text:
                "Приглашаем всех любителей автомобильного спорта принять участие во втором зимнем этапе соревнований <strong>TIME ATTACK «РАСХОД»!</strong><br><br>" +
                "Проверьте свои навыки управления автомобилем в зимних условиях, продемонстрируйте мастерство и поборитесь за медали и главный кубок соревнований. 🏆<br><br>" +
                "<strong>📅 Дата:</strong> 26 или 27 декабря<br>" +
                "<strong>🕦 Время:</strong> 11:30<br>" +
                "<strong>📍 Место проведения:</strong> г. Казань, площадка КШВВМ — Казанской школы высшего водительского мастерства.<br><br>" +
                "Точная дата проведения будет объявлена <strong>15 декабря.</strong><br><br>" +
                "<strong>Регистрация участников открывается 10 декабря.</strong><br><br>" +
                "Приглашайте друзей и близких — поддержка зрителей сделает соревнование ещё ярче!<br><br>" +
                "Будем рады видеть вас среди участников второго зимнего этапа TIME ATTACK «РАСХОД»!<br><br>" +
                "❗️Подробности и вопросы по участию — в личных сообщениях нашего канала:<br><br>" +
                "<a href=\"https://t.me/raskhoddd/193\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--signal);\">Связаться с организаторами</a>",
            date: "07.12.2026",
            image: "img/news/winter-stage-2026.png"
        },
         {
            title: "✨ GYMK:HANA 2027 ✨",
            text:
                "Казанская Школа Высшего Водительского Мастерства приглашает всех любителей автомобильного спорта принять участие в традиционной зимней Джимхане! 🎄<br><br>" +
                "В сезоне 2027 года запланировано проведение <strong>трёх этапов соревнований</strong> по трём категориям:<br>" +
                "• «Задний привод»;<br>" +
                "• «Полный привод»;<br>" +
                "• «Передний привод».<br><br>" +
                "Участников ждёт возможность продемонстрировать мастерство управления автомобилем на льду, проверить точность и последовательность выполнения заданий, а также обменяться опытом с другими автолюбителями.<br><br>" +
                "GYMK:HANA — это не только спортивное соревнование, но и отличная возможность развить навыки вождения, испытать себя и стать частью автомобильного сообщества.<br><br>" +
                "Приглашаем участников и зрителей присоединиться к мероприятию и провести время в атмосфере спорта, общения и здорового соперничества!<br><br>" +
                "<strong>До встречи на нашем автодроме!</strong><br><br>" +
                "✅ <strong>Регистрация участников доступна по ссылке:</strong><br><br>" +
                "<a href=\"https://driver-club.ru/gymk-hana\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--signal);\">Зарегистрироваться на GYMK:HANA 2027</a>",
            date: "09.12.2026",
            image: "img/news/gymk-hana-2027.png"
        },
        {
            title: "РЕЗУЛЬТАТЫ ТАЙМ АТТАК 4 ОКТЯБРЯ",
            text:
                "Подводим итоги тайм аттак, который прошёл 4 октября. " +
                "В абсолюте быстрее всех оказался Владимир Жугар (T1) с лучшим кругом 27,623 с. " +
                "На втором месте Эмиль Шарифуллин (27,652 с), на третьем Аклим Нугайбеков (28,631 с). " +
                "Лучшие в классах: T1 — Владимир Жугар, T2 — Кирилл Шкловский (29,219 с), T3 — Егор Бабинцев (30,778 с). " +
                "В заездах участвовали 32 гонщика, вместе они проехали 545 кругов. Спасибо всем, кто приехал! " +
                "Полная таблица результатов: <a href=\"https://docs.google.com/spreadsheets/d/e/2PACX-1vTRwOxuN2PvZhPXf2aB0twg-EebTmkVxpIc3QSZFXRGrRIhrwSHe5hLY847iLedYJBdQDtr73SEecIx/pubhtml#gid=225949531\" target=\"_blank\" rel=\"noopener\" style=\"color: var(--signal);\">смотреть</a>.",
            date: "05.10.2026",
            image: "img/news/itogi4oct.png"
        },
        {
            title: "ПРЕДСТАРТОВЫЙ ЭТАП ТАЙМ АТТАК В КАЗАНИ",
            text:
                "Всем стритерам, любителям автоспорта и просто водителям привет! " +
                "Команда «РАСХОД» совместно с «ERT» решила провести первый «предстартовый» этап тайм аттак в г. Казань. " +
                "В это время тяжело найти территорию, место или трек, где без особых проблем можно провести какую-либо гонку — " +
                "будь то джимхана, тайм аттак, батлы и т.д. Мы много работали и дошли до того, чтобы организовать для всех " +
                "автолюбителей Татарстана и не только гонку, которая соединит несколько авто-культур и большое количество автолюбителей.",
            date: "29.09.2026",
            image: "img/news/photoStart.png"
        },
        {
            title: "ВЫХОД В ЛЮДИ",
            text:
                  "Всем стритерам, любителям автоспорта и просто водителям привет! " +
                  "Мы решили полностью изменить концепцию нашей команды. Мы хотим продолжить развиваться, но уже вместе с вами. " +
                  "Мы думаем, что каждый хочет кататься без всяких траблов. Поэтому мы переходим из шайки агалов в закрытое комьюнити с бюджетом и ресурсами. " +
                  "Мы предоставляем поддержку во всех вопросах. " +
                  "Даем вам локации, а так же туториал по проезду. " +
                  "Вы получаете наш мерч, включая наклейки и все остальное. " +
                  "Мы контролируем чтобы материал с вашим автомобилем не оказался в ненужных руках, а вы на оренбургском. " +
                  "Предоставляем вам участие в различных мероприятиях данной тематики от нашего имени. " +
                  "А так же многое другое. " +
                  "Для вступления в наше сообщество вам требуется написать в личку тгк, после чего мы назначаем контрольный проезд с нами.",
            date: "24.09.2026",
            image: "img/news/OpenSoursCom1.png"
        }
    ];

    const trackEl = document.getElementById('news-track');
    const dotsEl  = document.getElementById('news-dots');
    const prevBtn = document.getElementById('news-prev');
    const nextBtn = document.getElementById('news-next');

    // Если блока новостей нет — тихо выходим
    if (!trackEl || !dotsEl || !prevBtn || !nextBtn) return;

    let current = 0;
    let autoplayTimer = null;

    // ---- Рендер слайдов ----
    trackEl.innerHTML = NEWS.map(item => `
        <div class="news-slide">
            <div class="news-image">
                <img class="news-backdrop" src="${item.image}" alt="" aria-hidden="true" loading="lazy">
                <img class="news-photo" src="${item.image}" alt="${item.title}" loading="lazy">
            </div>
            <div class="news-body">
                <div class="news-title">${item.title}</div>
                <div class="news-text">${item.text}</div>
                <div class="news-date">${item.date}</div>
            </div>
        </div>
    `).join('');

    // ---- Точки-индикаторы ----
    if (NEWS.length > 1) {
        dotsEl.innerHTML = NEWS.map((_, i) =>
            `<button class="news-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Новость ${i + 1}"></button>`
        ).join('');
    } else {
        dotsEl.innerHTML = '';
    }

    const dots = Array.from(dotsEl.querySelectorAll('.news-dot'));

    // ---- Переключение слайдов ----
    function goTo(index) {
        const total = NEWS.length;
        if (total === 0) return;
        current = (index + total) % total;
        shownAt = Date.now();
        trackEl.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    // ---- Умная автопрокрутка ----
    // Новость листается сама, только если выполняется всё сразу:
    //  1) блок новостей виден на экране и вкладка открыта;
    //  2) с показа этой новости прошло достаточно времени, чтобы её прочитать
    //     (считается по длине текста, но не меньше MIN_READ_MS и не больше MAX_READ_MS);
    //  3) последние IDLE_MS никто не касался экрана, не кликал, не листал и не нажимал клавиши;
    //  4) курсор мыши не стоит над блоком и в нём нет клавиатурного фокуса.
    const tickerEl = document.querySelector('.news-ticker');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const readTimes = NEWS.map(n => {
        const words = (n.title + ' ' + n.text).trim().split(/\s+/).length;
        return Math.min(MAX_READ_MS, Math.max(MIN_READ_MS, (words / WORDS_PER_SEC) * 1000));
    });

    let shownAt = Date.now();       // когда показана текущая новость
    let lastActivity = Date.now();  // когда пользователь в последний раз что-то делал
    let inView = false;
    let hovered = false;
    let focused = false;

    const markActivity = () => { lastActivity = Date.now(); };
    const resetReading = () => { shownAt = Date.now(); };

    function tick() {
        if (!inView || document.hidden || hovered || focused) return;
        const now = Date.now();
        if (now - shownAt >= readTimes[current] && now - lastActivity >= IDLE_MS) next();
    }

    // ---- Обработчики ----
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);
    dots.forEach(dot => {
        dot.addEventListener('click', () => goTo(parseInt(dot.dataset.index, 10)));
    });

    // любое действие пользователя откладывает автопрокрутку ещё на IDLE_MS
    ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(ev =>
        document.addEventListener(ev, markActivity, { passive: true })
    );
    window.addEventListener('scroll', markActivity, { passive: true });
    if (tickerEl) {
        // прокрутка длинного текста внутри самой новости
        tickerEl.addEventListener('scroll', markActivity, true);

        // курсор мыши над блоком — не листаем (на сенсорных экранах это не учитывается)
        tickerEl.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hovered = true; });
        tickerEl.addEventListener('pointerleave', () => { hovered = false; markActivity(); });

        // клавиатурный фокус внутри блока — не листаем (клик мышью по стрелке не считается)
        tickerEl.addEventListener('focusin', e => {
            focused = !!(e.target.matches && e.target.matches(':focus-visible'));
        });
        tickerEl.addEventListener('focusout', () => { focused = false; markActivity(); });
    }

    // время на чтение идёт только пока новости видны на экране
    if (tickerEl && 'IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
            inView = entries[0].isIntersecting;
            if (inView) resetReading();
        }, { threshold: 0.4 }).observe(tickerEl);
    } else {
        inView = true;
    }

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) resetReading();
    });

    // ---- Свайпы на мобильных ----
    let touchStartX = 0;
    trackEl.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    trackEl.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) next(); else prev();
        }
    }, { passive: true });

    // ---- Старт ----
    goTo(0);
    // при «уменьшении движения» в системе автопрокрутку не включаем, листать можно вручную
    if (NEWS.length > 1 && !prefersReduced) setInterval(tick, 500);
})();
