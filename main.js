
// ДАННЫЕ УСЛУГ — редактируй цены и тексты здесь

const SERVICES_DATA = [
    {
        id: 'cleaning', title: 'Чистки',
        items: [
            { name: 'Ультразвуковая чистка', price: '1700 ₽', desc: 'Деликатное очищение кожи ультразвуковой лопаткой: удаляет комедоны и ороговевшие клетки без травм.', contra: 'острые воспаления, экзема, герпес, паралич лицевого нерва' },
            { name: 'Механическая чистка', price: '1700 ₽', desc: 'Мануальная чистка для удаления глубоких комедонов и милиумов. Максимальная эффективность для проблемной кожи.', contra: 'гнойничковые высыпания в стадии обострения, экзема, герпес, гипертония' },
            { name: 'Комбинированная чистка', price: '2800 ₽', desc: 'Сочетание ультразвуковой и мануальной техник: поверхностное и глубокое очищение за одну процедуру.', contra: 'острые воспалительные элементы, экзема, герпес, купероз' },
            { name: 'Комплексная чистка', price: '3500 ₽', desc: 'Расширенный протокол чистки с предпилинговой подготовкой и уходовым завершением.', contra: 'острые воспаления, кожные заболевания, герпес в активной фазе' },
            { name: 'Гидропилинг', price: '3000 ₽', desc: 'Вакуумное очищение с одновременным увлажнением кожи сыворотками: чистка и уход в одной процедуре.', contra: 'герпес, острые воспаления, повреждения кожи, гипертония' },
            { name: 'Микродермабразия', price: '2500 ₽', desc: 'Алмазная шлифовка: выравнивает рельеф, осветляет постакне, полирует кожу.', contra: 'купероз, тонкая чувствительная кожа, острые воспаления, родинки в зоне обработки' },
            { name: 'Комплексная чистка + холодная плазма', price: '5000 ₽', desc: 'Комплексная чистка с завершением холодной плазмой: антибактериальный эффект и быстрое заживление.', contra: 'острые воспаления, герпес, повреждения кожи, кардиостимулятор' }
        ]
    },
    {
        id: 'peels', title: 'Пилинги',
        items: [
            { name: 'Поверхностный пилинг', price: '2000 ₽', desc: 'Лёгкий пилинг на фруктовых кислотах: освежает тон, выравнивает рельеф без реабилитации.', contra: 'повреждения кожи, герпес, свежий загар, индивидуальная непереносимость кислот' },
            { name: 'Пилинг-биоревитализант', price: '2500 ₽', desc: 'Пилинг с эффектом биоревитализации: отшелушивает и одновременно глубоко увлажняет.', contra: 'острые воспаления, герпес, беременность, непереносимость кислот' },
            { name: 'BioRePeel', price: '3200 ₽', desc: 'Итальянский биоревитализирующий пилинг без игл и реабилитации: тонус, сияние, работа с постакне.', contra: 'индивидуальная непереносимость компонентов, герпес, повреждения кожи' },
            { name: 'PRX-T33', price: '3300 ₽', desc: 'Эффект срединного пилинга без шелушения: TCA с перекисью водорода для плотной упругой кожи.', contra: 'беременность и лактация, герпес, острые воспаления, аллергия на компоненты' },
            { name: 'Пилинг Джесснера (срединный)', price: '3000 ₽', desc: 'Мощный срединный пилинг: работает с постакне, пигментацией, выраженным рельефом.', contra: 'беременность, герпес, повреждения кожи, свежий загар, купероз' },
            { name: 'Жёлтый пилинг (срединный)', price: '3500 ₽', desc: 'Ретиноевый пилинг с мощным омолаживающим эффектом: стимулирует коллаген, разглаживает морщины.', contra: 'беременность и лактация, заболевания печени, герпес, купероз' },
            { name: 'Пилинг GIGI', price: '2900 ₽', desc: 'Израильский пилинг со сбалансированной формулой: деликатное отшелушивание и восстановление.', contra: 'индивидуальная непереносимость, герпес, повреждения кожи в зоне нанесения' },
            { name: 'ТСА (глубокий пилинг)', price: '7000 ₽', desc: 'Глубокий трихлоруксусный пилинг: коррекция рубцов, глубоких морщин и выраженного постакне.', contra: 'беременность, склонность к келоидам, герпес, свежий загар, хронические дерматозы' }
        ]
    },
    {
        id: 'carboxy', title: 'Карбокситерапия',
        items: [
            { name: 'Карбокситерапия BIOTIME', price: '2000 ₽', desc: 'Неинвазивная карбокситерапия: молекулы CO₂ запускают обновление кожи, снимают отёчность и тусклость.', contra: 'беременность, гипертония, эпилепсия, острые воспаления' },
            { name: 'Карбокситерапия GIGI', price: '3000 ₽', desc: 'Премиальная карбокситерапия GIGI: выраженный лифтинг-эффект и глубокое обновление кожи.', contra: 'беременность, гипертония, эпилепсия, острые воспаления' }
        ]
    },
    {
        id: 'massage', title: 'Массаж',
        items: [
            { name: 'Классический массаж лица', price: '1800 ₽', note: 'Массаж лица', desc: 'Базовая техника: улучшает микроциркуляцию и тонус кожи, возвращает здоровый цвет лица.', contra: 'воспаления на коже, купероз, гипертония, герпес' },
            { name: 'Лимфодренажный массаж лица', price: '1800 ₽', note: 'Массаж лица', desc: 'Снимает отёчность и застой по массажным линиям, возвращает лицу чёткий овал.', contra: 'воспаление лимфоузлов, онкология, острые инфекции, купероз' },
            { name: 'Скульптурный массаж лица', price: '1800 ₽', note: 'Массаж лица', desc: 'Глубокая проработка мимических мышц: естественный лифтинг-эффект без инъекций.', contra: 'повреждения кожи, купероз, гипертония, инъекции менее 2 недель назад' },
            { name: 'Миофасциальный массаж лица', price: '2500 ₽', note: 'Массаж лица', desc: 'Работа с фасциями: снимает мышечные зажимы, разглаживает заломы и морщины.', contra: 'острые воспаления, повреждения кожи, грыжи, повышенная температура' },
            { name: 'Массаж по Жаке', price: '1000 ₽', note: 'Массаж лица', desc: 'Лечебная щипковая техника: эффективна при проблемной и жирной коже, нормализует себум.', contra: 'тонкая чувствительная кожа, купероз, острые воспаления, герпес' },
            { name: 'Скребок Гуаша', price: '1000 ₽', note: 'Массаж лица', desc: 'Китайская техника каменным скребком: улучшает кровообращение, снимает отёки и напряжение.', contra: 'повреждения кожи, купероз, заболевания крови, родинки в зоне обработки' },
            { name: 'Комплекс «Нефертити»', price: '2500 ₽', note: 'Комплексный массаж лица', desc: 'Комплексный массаж лица, шеи и декольте: чёткий овал и гладкая шея.', contra: 'онкология, гипертония, купероз, воспаления на коже' },
            { name: 'Комплекс «Кабидо»', price: '3000 ₽', note: 'Комплексный массаж лица', desc: 'Японская техника возрастного массажа: мощная работа с птозом и возрастными изменениями.', contra: 'повреждения кожи, купероз, гипертония, онкология' },
            { name: 'Комплекс «Скульптор»', price: '4500 ₽', note: 'Комплексный массаж лица', desc: 'Премиальная программа: скульптурные и миофасциальные техники для максимального лифтинга.', contra: 'недавние инъекции, купероз, повреждения кожи, гипертония' },
            { name: 'Массаж головы', price: '500 ₽', note: 'Массаж тела', desc: 'Расслабляет, улучшает кровообращение и питание корней волос, снимает стресс.', contra: 'грибковые поражения, экзема, травмы кожи головы, гипертония' },
            { name: 'Массаж шейно-воротниковой зоны', price: '1100 ₽', note: 'Массаж тела', desc: 'Снимает зажимы и напряжение в шее и плечах, улучшает кровоснабжение головы.', contra: 'гипертония, онкология, острые воспаления, травмы позвоночника' },
            { name: 'Массаж спины', price: '2000 ₽', note: 'Массаж тела', desc: 'Глубокая проработка мышц спины: снимает зажимы, улучшает осанку и самочувствие.', contra: 'острые воспаления, температура, онкология, кожные заболевания' },
            { name: 'Массаж рук', price: '700 ₽', note: 'Массаж тела', desc: 'Расслабляет мышцы рук, улучшает тонус кожи и подвижность суставов.', contra: 'повреждения кожи, воспаления, тромбозы' },
            { name: 'Массаж ног', price: '1000 ₽', note: 'Массаж тела', desc: 'Снимает тяжесть и отёчность ног, улучшает лимфо- и кровоток.', contra: 'варикоз в стадии обострения, тромбозы, воспаления, повреждения кожи' },
            { name: 'Массаж всего тела', price: '3500 ₽', note: 'Массаж тела', desc: 'Комплексный сеанс расслабления и восстановления всех групп мышц.', contra: 'онкология, острые инфекции, температура, кожные заболевания' }
        ]
    },
    {
        id: 'hardware', title: 'Аппаратная косметология',
        items: [
            { name: 'Микротоковая терапия', price: 'от 690 ₽', prices: [{ label: 'Лицо', price: '1650 ₽' }, { label: 'Лицо + шея', price: '2150 ₽' }, { label: 'Лицо + шея + декольте', price: '2550 ₽' }, { label: 'Зона вокруг глаз', price: '690 ₽' }], desc: 'Воздействие слабыми токами: возвращает тонус мышцам лица, снимает отёчность.', contra: 'кардиостимулятор, эпилепсия, беременность, онкология, металлические импланты' },
            { name: 'RF-лифтинг', price: 'от 790 ₽', prices: [{ label: 'Лицо', price: '1750 ₽' }, { label: 'Лицо + шея', price: '2250 ₽' }, { label: 'Лицо + шея + декольте', price: '2650 ₽' }, { label: 'Зона вокруг глаз', price: '790 ₽' }], desc: 'Радиочастотный лифтинг: прогрев коллагеновых волокон, подтяжка и разглаживание морщин.', contra: 'металлические импланты и нити, кардиостимулятор, беременность, онкология, купероз' },
            { name: 'Микронидлинг', price: 'от 1150 ₽', prices: [{ label: 'Лицо', price: '3200 ₽' }, { label: 'Лицо + шея', price: '3600 ₽' }, { label: 'Лицо + шея + декольте', price: '3900 ₽' }, { label: 'Зона вокруг глаз', price: '1150 ₽' }], desc: 'Микропроколы с мезококтейлями: запускает мощное обновление и уплотнение кожи.', contra: 'острые воспаления, нарушения свёртываемости крови, беременность, келоидные рубцы' },
            { name: 'Безинъекционная мезотерапия', price: 'от 850 ₽', prices: [{ label: 'Лицо', price: '2200 ₽' }, { label: 'Лицо + шея', price: '2400 ₽' }, { label: 'Лицо + шея + декольте', price: '2800 ₽' }, { label: 'Зона вокруг глаз', price: '850 ₽' }], desc: 'Безынъекционная доставка активных сывороток в глубокие слои кожи.', contra: 'индивидуальная непереносимость, повреждения кожи, беременность' },
            { name: 'Гидропилинг (H2O2)', price: '3000 ₽', desc: 'Вакуумный пилинг водородным раствором: глубокое увлажнение и антиоксидантная защита.', contra: 'герпес, острые воспаления, повреждения кожи, гипертония' },
            { name: 'Маски для лица', price: 'от 600 ₽', prices: [{ label: 'Альгинатная', price: '700 ₽' }, { label: 'Гипсовая', price: '1000 ₽' }, { label: 'ФДТ (световая)', price: '1000 ₽' }, { label: 'Кремовая', price: '600 ₽' }, { label: 'Тканевая стерильная', price: '700 ₽' }], desc: 'Завершение любой процедуры: питание, увлажнение и успокоение кожи по её потребностям.', contra: 'индивидуальная непереносимость компонентов' }
        ]
    },
    {
        id: 'plasma', title: 'Холодная плазма',
        items: [
            {
                name: 'Плазменное омоложение',
                price: 'от 2000 ₽',
                prices: [
                    { label: 'Лицо + глаза', price: '4500 ₽' },
                    { label: 'Шея + декольте', price: '4000 ₽' },
                    { label: 'Живот', price: '4500 ₽' },
                    { label: 'Локти', price: '2000 ₽' },
                    { label: 'Колени', price: '3000 ₽' },
                    { label: 'Кисти рук', price: '3000 ₽' }
                ],
                desc: 'Точечное воздействие плазмы: запускает синтез коллагена, подтягивает кожу, осветляет тон, уменьшает морщины и растяжки.',
                contra: 'беременность и лактация, онкология, нарушения свёртываемости крови, кардиостимулятор, эпилепсия, сахарный диабет в стадии декомпенсации, острые воспаления в зоне обработки'
            },
            {
                name: 'Безоперационная блефаропластика',
                price: '2700 ₽',
                desc: 'Лифтинг верхнего века плазмой без скальпеля и швов: открытый взгляд без сложной реабилитации.',
                contra: 'заболевания глаз в острой стадии, беременность и лактация, онкология, нарушения свёртываемости крови, кардиостимулятор, склонность к келоидным рубцам'
            },
            {
                name: 'Локальное воздействие',
                price: '2500 ₽',
                desc: 'Точечная плазменная обработка единичных образований на коже.',
                contra: 'подозрение на злокачественность образования, беременность, нарушения свёртываемости крови, острые воспаления в зоне обработки, склонность к келоидным рубцам'
            },
            {
                name: 'Плазменная шлифовка рубцов постакне',
                price: '3000 ₽',
                desc: 'Шлифовка рубцов постакне: выравнивает тон и рельеф кожи, минимизирует проявления акне.',
                contra: 'акне в активной стадии, беременность, онкология, нарушения свёртываемости крови, свежий загар, склонность к келоидным рубцам'
            },
            {
                name: 'Плазменное удаление папиллом',
                price: 'от 2500 ₽',
                prices: [
                    { label: 'До 10 шт', price: '2500 ₽' },
                    { label: 'Более 10 шт', price: '5000 ₽' }
                ],
                desc: 'Удаление папиллом плазменным скальпелем. Стоимость зависит от количества образований.',
                contra: 'подозрение на злокачественность образования, беременность и лактация, нарушения свёртываемости крови, эпилепсия, кардиостимулятор, склонность к келоидным рубцам'
            }
        ]
    },
    {
        id: 'body', title: 'Коррекция фигуры',
        items: [
            { name: 'Курс коррекции фигуры', price: 'от 15000 ₽', prices: [{ label: '12 процедур', price: '15000 ₽' }, { label: '18 процедур', price: '17000 ₽' }, { label: '27 процедур', price: '27000 ₽' }], note: 'В курс входит: обёртывание, вибромассаж, вакуумный массаж, миостимуляция, RF-лифтинг, кавитация', desc: 'Комплексная программа моделирования: уменьшение объёмов, лифтинг кожи, борьба с целлюлитом.', contra: 'беременность, онкология, варикоз, острые воспаления, сердечно-сосудистые заболевания' },
            { name: 'Карамельная липосакция', price: 'от 1250 ₽', prices: [{ label: 'Лицо', price: '1250 ₽' }, { label: 'Тело', price: '3450 ₽' }, { label: 'Живот + бока', price: '1550 ₽' }, { label: 'Ягодицы', price: '1550 ₽' }, { label: 'Ноги', price: '1550 ₽' }, { label: 'Спина', price: '1550 ₽' }], desc: 'Безоперационная методика липолиза: карамельный состав расщепляет жировые клетки и подтягивает кожу.', contra: 'беременность, повреждения кожи, варикоз в зоне обработки, индивидуальная непереносимость' }
        ]
    },
    {
        id: 'laser', title: 'Лазерная эпиляция', hint: true,
        items: [
            { name: 'Лазерная эпиляция (женская)', price: 'от 650 ₽', prices: [{ label: 'Зона S', price: '650 ₽' }, { label: 'Зона M', price: '1290 ₽' }, { label: 'Зона L', price: '2190 ₽' }, { label: 'Зона XL', price: '3290 ₽' }], desc: 'Гладкая кожа без бритвы и вросших волос. Диодный лазер, эффект с первой процедуры.', contra: 'беременность, онкология, острые воспаления, свежий загар, светлые и седые волосы' },
            { name: 'Лазерная эпиляция (мужская)', price: 'от 850 ₽', prices: [{ label: 'Зона S', price: '850 ₽' }, { label: 'Зона M', price: '1750 ₽' }, { label: 'Зона L', price: '2750 ₽' }, { label: 'Зона XL', price: '4350 ₽' }], desc: 'Удаление нежелательных волос для мужчин: любые зоны, стойкий результат курсом.', contra: 'беременность, онкология, острые воспаления, свежий загар, светлые и седые волосы' }
        ]
    },
    {
        id: 'meso', title: 'Мезотерапия / Биоревитализация',
        items: [
            { name: 'Фракционная мезотерапия', price: '3200 ₽', desc: 'Микроинъекции коктейлей фракционной методикой: точечная работа с проблемными зонами.', contra: 'нарушения свёртываемости крови, беременность, острые воспаления, аллергия на компоненты' },
            { name: 'Безинъекционная мезотерапия', price: '2200 ₽', desc: 'Безынъекционная доставка активных сывороток в глубокие слои кожи без проколов.', contra: 'индивидуальная непереносимость, повреждения кожи, беременность' },
            { name: 'Мезотерапия', price: '4500 ₽', desc: 'Инъекционное введение витаминных коктейлей: питание, тонус, работа с высыпаниями.', contra: 'беременность, нарушения свёртываемости крови, аллергия на компоненты, острые воспаления' },
            { name: 'Биоревитализация', price: '6000 ₽', desc: 'Инъекции гиалуроновой кислоты: глубокое увлажнение изнутри, сияние и упругость кожи.', contra: 'беременность и лактация, аллергия на гиалуроновую кислоту, острые воспаления, нарушения свёртываемости' }
        ]
    },
    {
        id: 'brows', title: 'Оформление бровей и ресниц',
        items: [
            { name: 'Оформление бровей', price: 'от 500 ₽', prices: [{ label: 'Коррекция', price: '500 ₽' }, { label: 'Окрашивание + коррекция', price: '800 ₽' }, { label: 'Ламинирование + коррекция', price: '800 ₽' }, { label: 'Ламинирование + окрашивание + коррекция', price: '1100 ₽' }], desc: 'Архитектура, цвет и долговременная укладка бровей: форма подбирается под тип лица.', contra: 'кожные заболевания в зоне бровей, аллергия на краситель, свежие ранки' },
            { name: 'Оформление ресниц', price: 'от 300 ₽', prices: [{ label: 'Ламинирование', price: '1000 ₽' }, { label: 'Окрашивание', price: '300 ₽' }, { label: 'Ламинирование + окрашивание', price: '1200 ₽' }, { label: 'Ламинирование + окрашивание + ботокс', price: '1500 ₽' }], desc: 'Изгиб, цвет и уход для ресниц: выразительный взгляд без ежедневного макияжа.', contra: 'заболевания глаз, аллергия на компоненты, конъюнктивит, недавние операции на глазах' }
        ]
    },
    {
        id: 'aftercare', title: 'Постпроцедурный уход',
        items: [
            // ВНИМАНИЕ: услуги и цены уточнить у Оксаны!
            { name: 'Постпроцедурный уход', price: 'уточняйте', desc: 'Профессиональная косметика для домашнего ухода после процедур: закрепляет и продлевает результат.', contra: 'индивидуальная непереносимость компонентов' }
        ]
    }
];

// РЕНДЕР ТАБОВ И КАТЕГОРИЙ

(function renderServices() {
    const tabsBox = document.getElementById('servicesTabs');
    const catBox = document.getElementById('servicesCategories');
    if (!tabsBox || !catBox) return;

    function cardHTML(item) {
        const priceBlock = item.prices
            ? `<div class="services-card__price"><span class="services-card__price-current">${item.price}</span></div>
               <ul class="services-card__prices">${item.prices.map(p => `<li><span>${p.label}</span><span>${p.price}</span></li>`).join('')}</ul>`
            : `<div class="services-card__price"><span class="services-card__price-current">${item.price}</span></div>`;

        return `
        <div class="services-card">
            <div class="services-card__content">
                <h3 class="services-card__title">${item.name}</h3>
                ${priceBlock}
                ${item.note ? `<p class="services-card__note">${item.note}</p>` : ''}
                <p class="services-card__description">${item.desc}</p>
                <p class="services-card__contra"><strong>Противопоказания:</strong> ${item.contra}</p>
            </div>
        </div>`;
    }

    SERVICES_DATA.forEach((cat, i) => {
        // Таб
        const tab = document.createElement('button');
        tab.className = 'services__tab' + (i === 0 ? ' active' : '');
        tab.setAttribute('data-category', cat.id);
        tab.textContent = cat.title;
        tabsBox.appendChild(tab);

        // Категория
        const wrap = document.createElement('div');
        wrap.className = 'services__category' + (i === 0 ? ' active' : '');
        wrap.setAttribute('data-category', cat.id);

        const hintBtn = cat.hint
            ? `<button class="services__hint-btn" data-open-zones>
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                   Что входит в зоны
               </button>`
            : '';

        wrap.innerHTML = `
            <div class="services__category-head">
                <h3 class="services__category-title">${cat.title}</h3>
                ${hintBtn}
            </div>
            <div class="services-slider">
                <button class="services-slider__button services-slider__button--prev" aria-label="Предыдущий">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </button>
                <div class="services-slider__track">
                    ${cat.items.map(cardHTML).join('')}
                </div>
                <button class="services-slider__button services-slider__button--next" aria-label="Следующий">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </button>
            </div>`;
        catBox.appendChild(wrap);
    });
})();

// МОДАЛЬНОЕ ОКНО ЗОН ЛАЗЕРНОЙ ЭПИЛЯЦИИ

const zonesModal = document.getElementById('zonesModal');

document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-zones]')) {
        zonesModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    if (e.target.closest('[data-close]')) {
        zonesModal.classList.remove('open');
        document.body.style.overflow = '';
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && zonesModal.classList.contains('open')) {
        zonesModal.classList.remove('open');
        document.body.style.overflow = '';
    }
});



// Бургер-меню
const burger = document.querySelector('.header__burger');
const mobileMenu = document.querySelector('.header__mobile-menu');
const body = document.body;
const mobileMenuLinks = document.querySelectorAll('.header__mobile-menu-item, .header__mobile-cta');

// Открытие/закрытие меню
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    body.classList.toggle('menu-open');
});

// Закрытие при клике на ссылку
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.classList.remove('menu-open');
    });
});

// Закрытие при клике вне меню (опционально)
document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('active') &&
        !mobileMenu.contains(e.target) &&
        !burger.contains(e.target)) {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.classList.remove('menu-open');
    }
});

// Плавный скролл для якорных ссылок
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 86;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});




// Слайдер галереи
const sliderTrack = document.querySelector('.slider__track');
const slides = document.querySelectorAll('.slider__slide');
const prevButton = document.querySelector('.slider__button--prev');
const nextButton = document.querySelector('.slider__button--next');
const dots = document.querySelectorAll('.slider__dot');

let currentIndex = 0;
const totalSlides = slides.length;

// Функция обновления слайдера
function updateSlider() {
    // Сдвигаем трек
    sliderTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Обновляем активную точку
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
    });
}

// Клик на кнопку "Вперёд"
nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
});

// Клик на кнопку "Назад"
prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
});

// Клик на точки
dots.forEach((dot) => {
    dot.addEventListener('click', () => {
        currentIndex = parseInt(dot.getAttribute('data-index'));
        updateSlider();
    });
});

// Свайп на мобильных устройствах
let touchStartX = 0;
let touchEndX = 0;

sliderTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

sliderTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Свайп влево — следующий слайд
            currentIndex = (currentIndex + 1) % totalSlides;
        } else {
            // Свайп вправо — предыдущий слайд
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        }
        updateSlider();
    }
}

// Клавиатурная навигация (стрелки)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    } else if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    }
});



// === Табы секции услуг ===
const tabs = document.querySelectorAll('.services__tab');
const categories = document.querySelectorAll('.services__category');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const category = tab.getAttribute('data-category');

        tabs.forEach(t => t.classList.remove('active'));
        categories.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        const target = document.querySelector(`.services__category[data-category="${category}"]`);
        if (target) target.classList.add('active');
    });
});

// === Слайдеры секции услуг ===
const servicesSliders = document.querySelectorAll('.services-slider');

servicesSliders.forEach((slider) => {
    const track = slider.querySelector('.services-slider__track');
    const cards = Array.from(slider.querySelectorAll('.services-card'));
    const prevBtn = slider.querySelector('.services-slider__button--prev');
    const nextBtn = slider.querySelector('.services-slider__button--next');

    let pageIndex = 0;
    let pages = [];

    function getCardsPerView() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1200) return 2;
        return 3;
    }

    function buildPages() {
        const perView = getCardsPerView();
        pages = [];
        for (let i = 0; i < cards.length; i += perView) {
            pages.push(cards.slice(i, i + perView));
        }
    }

    function getMaxPage() {
        return pages.length - 1;
    }

    function render() {
        buildPages();
        if (pageIndex > getMaxPage()) pageIndex = getMaxPage();
        if (pageIndex < 0) pageIndex = 0;

        const currentPage = pages[pageIndex] || [];

        // Старые карточки скрываем, новые показываем
        cards.forEach(card => card.classList.remove('visible'));
        currentPage.forEach(card => card.classList.add('visible'));

        // Центрирование последней неполной страницы — только десктоп
        const isDesktop = window.innerWidth > 1200;
        const isLastIncomplete = pageIndex === getMaxPage() && currentPage.length < getCardsPerView();
        track.classList.toggle('centered', isDesktop && isLastIncomplete);

        prevBtn.disabled = pageIndex === 0;
        nextBtn.disabled = pageIndex >= getMaxPage();
    }

    nextBtn.addEventListener('click', () => {
        if (pageIndex < getMaxPage()) {
            pageIndex++;
            render();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (pageIndex > 0) {
            pageIndex--;
            render();
        }
    });

    // Свайпы
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0 && pageIndex < getMaxPage()) {
                pageIndex++;
                render();
            } else if (diff < 0 && pageIndex > 0) {
                pageIndex--;
                render();
            }
        }
    }, { passive: true });

    // Сброс слайдера при переключении таба
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            const categoryEl = document.querySelector(`.services__category[data-category="${category}"]`);
            if (categoryEl && categoryEl.contains(slider)) {
                pageIndex = 0;
                requestAnimationFrame(() => {
                    render();
                });
            }
        });
    });

    window.addEventListener('resize', () => {
        render();
    });

    render();
});



// === Слайдер сертификатов (единственная версия) ===
(function () {
    const slider = document.querySelector('.cert-slider');
    if (!slider || slider.dataset.initialized) return;
    slider.dataset.initialized = '1';

    const viewport = slider.querySelector('.cert-slider__viewport');
    const track = slider.querySelector('.cert-slider__track');
    const slides = Array.from(track.querySelectorAll('.cert-slider__slide'));
    const prevBtn = slider.querySelector('.cert-slider__button--prev');
    const nextBtn = slider.querySelector('.cert-slider__button--next');
    const dotsBox = document.querySelector('.cert-slider__dots');
    const counter = document.querySelector('.cert-slider__counter');

    let current = Math.max(0, slides.findIndex(s => s.classList.contains('active')));

    // Точки
    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'cert-slider__dot';
        dot.setAttribute('aria-label', `Сертификат ${i + 1}`);
        dot.addEventListener('click', () => go(i));
        dotsBox.appendChild(dot);
    });
    const dots = Array.from(dotsBox.children);

    function update() {
        const slideWidth = slides[0].offsetWidth;
        const viewportWidth = viewport.clientWidth;
        const styles = getComputedStyle(track);
        const gap = parseFloat(styles.columnGap || styles.gap) || 0;

        // Размеры ещё не готовы — повторяем на следующем кадре
        if (!slideWidth || !viewportWidth) {
            requestAnimationFrame(update);
            return;
        }

        slides.forEach((s, i) => s.classList.toggle('active', i === current));
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
        counter.textContent =
            String(current + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');

        // Позиция из индекса: не может «потеряться»
        const shift = current * (slideWidth + gap) - (viewportWidth - slideWidth) / 2;
        track.style.transform = `translateX(${-shift}px)`;

        prevBtn.disabled = current === 0;
        nextBtn.disabled = current === slides.length - 1;
    }

    function go(index) {
        const next = Math.min(Math.max(index, 0), slides.length - 1);
        if (next === current) return;
        current = next;
        update();
    }

    nextBtn.addEventListener('click', () => go(current + 1));
    prevBtn.addEventListener('click', () => go(current - 1));

    // Свайп по 1 фото
    let sx = 0;
    viewport.addEventListener('touchstart', (e) => {
        sx = e.changedTouches[0].screenX;
    }, { passive: true });

    viewport.addEventListener('touchend', (e) => {
        const diff = sx - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) go(current + (diff > 0 ? 1 : -1));
    }, { passive: true });

    window.addEventListener('resize', update);
    window.addEventListener('load', update);

    // Первый рендер без анимации
    slider.classList.add('no-anim');
    update();
    requestAnimationFrame(() => {
        requestAnimationFrame(() => slider.classList.remove('no-anim'));
    });
})();