/* SmartBuild AI — клиентская часть (без фреймворков). */
(function () {
  'use strict';

  // ---------- Иконки ----------
  const I = {
    walls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9.3h18M3 14.7h18M9 4v5.3M15 4v5.3M6 9.3v5.4M12 9.3v5.4M18 9.3v5.4M9 14.7V20M15 14.7V20"/></svg>',
    insulation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6c2.7-2 5.3 2 8 0s5.3-2 8 0M4 12c2.7-2 5.3 2 8 0s5.3-2 8 0M4 18c2.7-2 5.3 2 8 0s5.3-2 8 0"/></svg>',
    roofing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12 12 4l10 8"/><path d="M5 10.5V20h14v-9.5"/><path d="M7.5 8.5h9M5.5 11.5h13"/></svg>',
    floors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 15 12 10l9 5-9 5z"/><path d="M7.5 12.5l9 5M16.5 12.5l-9 5"/><path d="M12 3v4M9 5l3 2 3-2"/></svg>',
    facade: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10.5 21v-3h3v3"/></svg>',
    strength: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke-linecap="round"/></svg>',
    price: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M8.5 13.5h7M12 13.5v4M8.5 15.5h7" /></svg>',
    thermal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 13.5V5a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0z"/><path d="M12 9v6"/><path d="M18 4l2 0M18 8h2"/></svg>',
    moisture: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z"/><path d="M9 14.5a3 3 0 0 0 3 3" stroke-linecap="round"/></svg>',
    fire: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21c-4 0-6.5-2.6-6.5-6.2 0-3.8 3.4-5.6 3.9-10 2.6 1.6 4.6 4.6 4.6 6.7.8-.6 1.4-1.6 1.6-2.8 1.8 1.5 2.9 3.8 2.9 6.1 0 3.6-2.5 6.2-6.5 6.2z"/></svg>',
    durability: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/></svg>',
    cold: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2"/></svg>',
    moderate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="9" r="3.2"/><path d="M9 2.5v1.3M3.8 9H2.5M4.4 4.4l.9.9M13.6 4.4l-.9.9"/><path d="M8 19h10a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.2 1.5A2.8 2.8 0 0 0 8 19z"/></svg>',
    hot_dry: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    humid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 17a4 4 0 0 1 .5-8A5.5 5.5 0 0 1 18 9.5a3.8 3.8 0 0 1-.5 7.5z"/><path d="M8 20l-.7 1.5M12 20l-.7 1.5M16 20l-.7 1.5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.1 5.6 5.9 2.2-5.9 2.2L12 18.1l-2.1-5.6-5.9-2.2 5.9-2.2z"/><path d="M19 15l.9 2.2 2.1.8-2.1.8L19 21l-.9-2.2L16 18l2.1-.8z" opacity=".7"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
    table: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14.5h18M9 9v11"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 13.8 7 22l5-3 5 3-1.5-8.2"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-8a2.5 2.5 0 0 1 2.5 2.5V9h5.6a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.8 20H7"/></svg>',
    down: '<svg viewBox="0 0 24 24"><path d="M17 13V4h3v9zM17 13l-4 8a2.5 2.5 0 0 1-2.5-2.5V15H4.9a2 2 0 0 1-2-2.3l1.3-7A2 2 0 0 1 6.2 4H17"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M16 13h2"/></svg>'
  };

  // ---------- Тексты RU / KK ----------
  const T = {
    ru: {
      nav_history: 'История', history_title: 'Сохранённые подборы', history_name: 'Название подбора', history_save_name: 'Сохранить название', history_note: 'Последние 10 результатов хранятся только в этом браузере. Их можно открыть без нового запроса к ИИ.', history_empty: 'Пока нет подборов. Пройдите подбор, чтобы сохранить результат.', open_result: 'Открыть результат', delete_result: 'Удалить', export_pdf: 'Сохранить в PDF', export_feedback: 'Скачать отзывы (JSON)', run_error: 'Не удалось загрузить данные. Проверьте соединение и повторите.', cost_note: 'Расчёт включает только материал на указанную площадь. Доставка, монтаж и запас не включены. Если цены нет, бюджет проверить нельзя.', nav_select: 'Подбор', nav_kb: 'База материалов', nav_about: 'Как работает ИИ',
      hero_eyebrow: 'ИИ-подбор строительных материалов',
      hero_title: 'Правильный материал — за минуты, а не за несколько дней',
      hero_sub: 'Укажите вид работ, бюджет, регион и что для вас важнее. ИИ сравнит материалы из нашей базы и объяснит, что выбрать и почему.',
      hero_p1: 'Своя база с источниками', hero_p2: 'Сравнительная таблица', hero_p3: 'Русский и қазақ тілі',
      step1: 'Вид работ', step2: 'Параметры', step3: 'Приоритеты',
      s1_title: 'Какие работы планируете?', s2_title: 'Объём, бюджет и условия', s3_title: 'Что для вас важнее всего?',
      s3_sub: 'Выберите до трёх критериев по порядку важности — первый важнее всего.',
      area: 'Площадь работ', area_hint: 'Площадь стен, кровли, пола или фасада', budget: 'Бюджет на материалы',
      budget_hint: 'Оставьте пустым, если бюджет не ограничен', region: 'Регион', climate: 'Климатические условия',
      climate_auto: 'Подставлено по региону ориентировочно — при необходимости измените.',
      back: 'Назад', next: 'Далее', run: 'Подобрать с ИИ',
      materials_n: n => n + ' ' + plural(n, 'материал', 'материала', 'материалов') + ' в базе',
      cat: { walls: 'Стены', insulation: 'Утепление', roofing: 'Кровля', floors: 'Полы', facade: 'Фасад' },
      cat_d: { walls: 'Блоки, кирпич, керамика', insulation: 'Минвата, XPS, PIR', roofing: 'Гибкая, металлическая, битумная', floors: 'Керамогранит, ламинат, SPC', facade: 'Сайдинг, штукатурка' },
      clim: { cold: 'Суровая зима', moderate: 'Умеренный', hot_dry: 'Жаркое сухое лето', humid: 'Повышенная влажность' },
      crit: { strength: 'Прочность', price: 'Цена', thermal: 'Теплоизоляция', moisture: 'Влагостойкость', fire: 'Пожаробезопасность', durability: 'Долговечность' },
      crit_d: { strength: 'Несущая способность, марка/класс', price: 'Стоимость на вашу площадь', thermal: 'Чем ниже λ, тем теплее', moisture: 'Водопоглощение и морозостойкость', fire: 'Группа горючести', durability: 'Гарантия, срок службы, класс износа' },
      crit_na: 'для этого вида работ в базе нет данных',
      err_cat: 'Выберите вид работ.', err_area: 'Укажите площадь от 1 до 100 000 м².', err_budget: 'Бюджет должен быть числом в тенге.',
      err_prio: 'Выберите хотя бы один приоритет.',
      loading_title: 'ИИ анализирует материалы',
      load_steps: ['Загружаем базу материалов', 'Отбираем подходящие записи и считаем стоимость', 'Gemini сравнивает материалы по вашим приоритетам', 'Формируем рекомендацию на двух языках'],
      res_title: 'Рекомендации SmartBuild AI',
      mode_ai: 'Ответ искусственного интеллекта', mode_ai_d: m => 'Модель Google Gemini (' + m + ') проанализировала записи нашей базы. Числа в таблице взяты из базы, а не придуманы ИИ.',
      mode_fb: 'Резервный режим — искусственный интеллект недоступен',
      mode_fb_d: r => 'Показан результат простой формулы по нашей базе, без анализа ИИ. Причина: ' + r + '.',
      reasons: { no_api_key: 'ключ Gemini не настроен на сервере', ai_unavailable: 'сервис Gemini не ответил', ai_invalid_output: 'ответ ИИ не прошёл проверку', network: 'нет связи с сервером', no_materials: 'в базе нет материалов этой категории' },
      data_src: { sheets: 'Данные: Google Таблица', local: 'Данные: резервная копия базы' },
      rank_n: n => n === 1 ? 'Лучший выбор' : 'Вариант ' + n,
      fit: 'соответствие', per_m2: 'за м²', total: n => 'на ' + fmtNum(n) + ' м²',
      bst: { within: 'В пределах бюджета', over: 'Превышает бюджет', unknown: 'Цена не указана в базе', no_budget: 'Бюджет не задан' },
      pros: 'Преимущества', cons: 'Недостатки',
      cmp_title: 'Сравнительная таблица', cmp_note: 'Все значения взяты из базы материалов. «нет данных» — характеристика не подтверждена источником. ★ — лучшее значение в строке.',
      rows: { type: 'Тип', cost: 'Цена за м²', total: 'Итого на площадь', budget: 'Бюджет', lambda: 'Теплопроводность λ', strength: 'Прочность', frost: 'Морозостойкость', water: 'Водопоглощение', fire: 'Пожарная безопасность', life: 'Гарантия / срок службы', wear: 'Класс износостойкости', thick: 'Толщина', density: 'Плотность', lim: 'Ограничения', src: 'Источник' },
      nodata: 'нет данных', cycles: 'циклов', years: 'лет', warranty: 'гарантия', life: 'срок службы',
      final_title: 'Итоговая рекомендация', gaps: 'Что уточнить',
      src_title: 'Источники данных', checked: 'проверено',
      fb_title: 'Была ли рекомендация полезной?', fb_up: 'Полезно', fb_down: 'Бесполезно', fb_comment: 'Комментарий (необязательно): что улучшить?',
      fb_send: 'Отправить отзыв', fb_ok: 'Спасибо! Отзыв сохранён в Google Таблицу.',
      fb_noconf: 'Спасибо! Сервер обратной связи ещё не подключён — отзыв сохранён только в этом браузере.',
      fb_err: 'Не удалось отправить отзыв на сервер — он сохранён в этом браузере.', fb_pick: 'Сначала выберите «Полезно» или «Бесполезно».',
      new_search: 'Новый подбор', change: 'Изменить параметры',
      fb_why_best: (name, crit) => 'По формуле базы «' + name + '» набрал больше всего баллов с учётом приоритетов: ' + crit + '.',
      fb_pro_val: { thermal: v => 'Низкая теплопроводность: λ = ' + v + ' Вт/(м·К)', strength: v => 'Прочность: ' + v, frost: v => 'Морозостойкость F' + v, water: v => 'Водопоглощение ' + v, fire: v => 'Пожарная безопасность: ' + v, life: v => v, wear: v => 'Класс износостойкости ' + v, price: v => 'Ниже цена: ' + v + ' за м²' },
      fb_con_missing: list => 'В базе нет данных: ' + list,
      fb_con_over: 'Стоимость превышает указанный бюджет',
      fb_final: (name) => 'В резервном режиме лучший результат по формуле — «' + name + '». Это не анализ ИИ: перед выбором проверьте ограничения и цены у продавца.',
      kb_title: 'База строительных материалов', kb_sub: 'Каждая запись содержит источник, дату проверки, единицы измерения и ограничения. Пустые значения — это данные, которые мы не смогли подтвердить.',
      kb_all: 'Все', status: { verified: 'проверено', partial: 'частично' }, price: 'Цена',
      footer_team: 'Команда SMART BUILD, 9-топ', footer_note: 'Рекомендации носят справочный характер. Перед покупкой уточните характеристики и цены у продавца.',
      about_title: 'Как работает искусственный интеллект',
      about_sub: 'ИИ — ядро SmartBuild AI: он сравнивает материалы, взвешивает приоритеты и климат и объясняет выбор. Наш код только готовит для него проверенные данные.',
      flow: [['Ваш запрос', 'Вид работ, площадь, бюджет, регион, климат и до трёх приоритетов.'], ['Своя база знаний', 'Записи из Google Таблицы SmartBuild: характеристики, цены, ограничения и источники.'], ['Анализ Gemini', 'Модель сравнивает кандидатов по приоритетам и климату и выбирает 2–3 лучших. Ей запрещено придумывать данные.'], ['Результат и отзыв', 'Карточки, таблица, итоговая рекомендация на RU и KZ. Ваш отзыв сохраняется в таблицу.']],
      kv: [['Модель ИИ', 'Google Gemini (Flash-семейство) через Gemini API; точный идентификатор задаётся в настройках сервера'], ['Где хранится ключ', 'Только в переменных окружения Vercel — в браузер он не попадает'], ['База знаний', 'Google Таблица (опубликованный CSV) + резервная копия materials.json'], ['Защита от выдумок', 'В ИИ передаются только записи базы; таблица сравнения строится из базы, а не из текста ИИ'], ['Если ИИ недоступен', 'Показывается результат формулы с надписью «Резервный режим — искусственный интеллект недоступен»']],
      kb_load_err: 'Не удалось загрузить базу с сервера — показана локальная копия.'
    },
    kk: {
      nav_history: 'Тарих', history_title: 'Сақталған таңдаулар', history_name: 'Таңдау атауы', history_save_name: 'Атауын сақтау', history_note: 'Соңғы 10 нәтиже тек осы браузерде сақталады. Оларды ЖИ-ге жаңа сұраныссыз ашуға болады.', history_empty: 'Тарих бос. Нәтижені сақтау үшін материал таңдаңыз.', open_result: 'Нәтижені ашу', delete_result: 'Жою', export_pdf: 'PDF сақтау', export_feedback: 'Пікірлерді жүктеу (JSON)', run_error: 'Деректер жүктелмеді. Байланысты тексеріп, қайталаңыз.', cost_note: 'Есепке тек көрсетілген ауданға арналған материал кіреді. Жеткізу, монтаж және қор қосылмаған. Баға болмаса, бюджет тексерілмейді.', nav_select: 'Таңдау', nav_kb: 'Материалдар базасы', nav_about: 'ЖИ қалай жұмыс істейді',
      hero_eyebrow: 'ЖИ арқылы құрылыс материалдарын таңдау',
      hero_title: 'Дұрыс материал — бірнеше күнде емес, бірнеше минутта',
      hero_sub: 'Жұмыс түрін, бюджетті, аймақты және сіз үшін не маңызды екенін көрсетіңіз. ЖИ біздің базадағы материалдарды салыстырып, нені және неге таңдау керегін түсіндіреді.',
      hero_p1: 'Дереккөздері бар өз база', hero_p2: 'Салыстыру кестесі', hero_p3: 'Қазақ және орыс тілі',
      step1: 'Жұмыс түрі', step2: 'Параметрлер', step3: 'Басымдықтар',
      s1_title: 'Қандай жұмыс жоспарлап отырсыз?', s2_title: 'Көлем, бюджет және жағдай', s3_title: 'Сіз үшін ең маңыздысы не?',
      s3_sub: 'Маңыздылық реті бойынша үш критерийге дейін таңдаңыз — біріншісі ең маңыздысы.',
      area: 'Жұмыс ауданы', area_hint: 'Қабырға, шатыр, еден немесе қасбет ауданы', budget: 'Материалдарға бюджет',
      budget_hint: 'Бюджет шектелмесе, бос қалдырыңыз', region: 'Аймақ', climate: 'Климаттық жағдай',
      climate_auto: 'Аймақ бойынша шамамен қойылды — қажет болса өзгертіңіз.',
      back: 'Артқа', next: 'Әрі қарай', run: 'ЖИ арқылы таңдау',
      materials_n: n => 'Базада ' + n + ' материал',
      cat: { walls: 'Қабырғалар', insulation: 'Жылу оқшаулау', roofing: 'Шатыр', floors: 'Едендер', facade: 'Қасбет' },
      cat_d: { walls: 'Блоктар, кірпіш, керамика', insulation: 'Минмақта, XPS, PIR', roofing: 'Иілгіш, металл, битумды', floors: 'Керамогранит, ламинат, SPC', facade: 'Сайдинг, сылақ' },
      clim: { cold: 'Қатал қыс', moderate: 'Қоңыржай', hot_dry: 'Ыстық құрғақ жаз', humid: 'Жоғары ылғалдылық' },
      crit: { strength: 'Беріктік', price: 'Баға', thermal: 'Жылу оқшаулау', moisture: 'Ылғалға төзімділік', fire: 'Өрт қауіпсіздігі', durability: 'Ұзақ мерзімділік' },
      crit_d: { strength: 'Көтергіштік, марка/класс', price: 'Сіздің ауданыңызға құны', thermal: 'λ неғұрлым төмен болса, соғұрлым жылы', moisture: 'Су сіңіру және аязға төзімділік', fire: 'Жанғыштық тобы', durability: 'Кепілдік, қызмет мерзімі, тозу класы' },
      crit_na: 'бұл жұмыс түрі үшін базада дерек жоқ',
      err_cat: 'Жұмыс түрін таңдаңыз.', err_area: 'Ауданды 1-ден 100 000 м²-ге дейін көрсетіңіз.', err_budget: 'Бюджет теңгемен сан болуы керек.',
      err_prio: 'Кемінде бір басымдықты таңдаңыз.',
      loading_title: 'ЖИ материалдарды талдауда',
      load_steps: ['Материалдар базасын жүктеп жатырмыз', 'Сәйкес жазбаларды іріктеп, құнын есептеп жатырмыз', 'Gemini материалдарды басымдықтарыңыз бойынша салыстыруда', 'Ұсынысты екі тілде дайындап жатырмыз'],
      res_title: 'SmartBuild AI ұсыныстары',
      mode_ai: 'Жасанды интеллект жауабы', mode_ai_d: m => 'Google Gemini моделі (' + m + ') біздің база жазбаларын талдады. Кестедегі сандар ЖИ ойлап тапқан жоқ — базадан алынды.',
      mode_fb: 'Резервтік режим — жасанды интеллект қолжетімсіз',
      mode_fb_d: r => 'ЖИ талдауынсыз, біздің база бойынша қарапайым формуланың нәтижесі көрсетілген. Себебі: ' + r + '.',
      reasons: { no_api_key: 'серверде Gemini кілті бапталмаған', ai_unavailable: 'Gemini қызметі жауап бермеді', ai_invalid_output: 'ЖИ жауабы тексеруден өтпеді', network: 'сервермен байланыс жоқ', no_materials: 'базада бұл санаттағы материал жоқ' },
      data_src: { sheets: 'Деректер: Google кестесі', local: 'Деректер: базаның резервтік көшірмесі' },
      rank_n: n => n === 1 ? 'Ең жақсы таңдау' : n + '-нұсқа',
      fit: 'сәйкестік', per_m2: 'м² үшін', total: n => fmtNum(n) + ' м² үшін',
      bst: { within: 'Бюджетке сыяды', over: 'Бюджеттен асады', unknown: 'Базада баға көрсетілмеген', no_budget: 'Бюджет берілмеген' },
      pros: 'Артықшылықтары', cons: 'Кемшіліктері',
      cmp_title: 'Салыстыру кестесі', cmp_note: 'Барлық мәндер материалдар базасынан алынған. «дерек жоқ» — сипаттама дереккөзбен расталмаған. ★ — жолдағы ең жақсы мән.',
      rows: { type: 'Түрі', cost: 'м² бағасы', total: 'Аудан бойынша барлығы', budget: 'Бюджет', lambda: 'Жылу өткізгіштік λ', strength: 'Беріктік', frost: 'Аязға төзімділік', water: 'Су сіңіру', fire: 'Өрт қауіпсіздігі', life: 'Кепілдік / қызмет мерзімі', wear: 'Тозуға төзімділік класы', thick: 'Қалыңдығы', density: 'Тығыздығы', lim: 'Шектеулер', src: 'Дереккөз' },
      nodata: 'дерек жоқ', cycles: 'цикл', years: 'жыл', warranty: 'кепілдік', life: 'қызмет мерзімі',
      final_title: 'Қорытынды ұсыныс', gaps: 'Нені нақтылау керек',
      src_title: 'Деректер көздері', checked: 'тексерілді',
      fb_title: 'Ұсыныс пайдалы болды ма?', fb_up: 'Пайдалы', fb_down: 'Пайдасыз', fb_comment: 'Пікір (міндетті емес): нені жақсарту керек?',
      fb_send: 'Пікір жіберу', fb_ok: 'Рақмет! Пікір Google кестесіне сақталды.',
      fb_noconf: 'Рақмет! Кері байланыс сервері әлі қосылмаған — пікір тек осы браузерде сақталды.',
      fb_err: 'Пікірді серверге жіберу мүмкін болмады — ол осы браузерде сақталды.', fb_pick: 'Алдымен «Пайдалы» немесе «Пайдасыз» таңдаңыз.',
      new_search: 'Жаңа таңдау', change: 'Параметрлерді өзгерту',
      fb_why_best: (name, crit) => 'База формуласы бойынша «' + name + '» басымдықтарды ескергенде ең көп балл жинады: ' + crit + '.',
      fb_pro_val: { thermal: v => 'Жылу өткізгіштігі төмен: λ = ' + v + ' Вт/(м·К)', strength: v => 'Беріктігі: ' + v, frost: v => 'Аязға төзімділік F' + v, water: v => 'Су сіңіру ' + v, fire: v => 'Өрт қауіпсіздігі: ' + v, life: v => v, wear: v => 'Тозуға төзімділік класы ' + v, price: v => 'Бағасы төмен: м² үшін ' + v },
      fb_con_missing: list => 'Базада дерек жоқ: ' + list,
      fb_con_over: 'Құны көрсетілген бюджеттен асады',
      fb_final: (name) => 'Резервтік режимде формула бойынша ең жақсы нәтиже — «' + name + '». Бұл ЖИ талдауы емес: таңдау алдында шектеулер мен бағаларды сатушыдан тексеріңіз.',
      kb_title: 'Құрылыс материалдарының базасы', kb_sub: 'Әр жазбада дереккөз, тексеру күні, өлшем бірліктері және шектеулер бар. Бос мәндер — біз растай алмаған деректер.',
      kb_all: 'Барлығы', status: { verified: 'тексерілген', partial: 'ішінара' }, price: 'Баға',
      footer_team: 'SMART BUILD командасы, 9-топ', footer_note: 'Ұсыныстар анықтамалық сипатта. Сатып алар алдында сипаттамалар мен бағаларды сатушыдан нақтылаңыз.',
      about_title: 'Жасанды интеллект қалай жұмыс істейді',
      about_sub: 'ЖИ — SmartBuild AI-дың өзегі: ол материалдарды салыстырады, басымдықтар мен климатты ескереді және таңдауды түсіндіреді. Біздің код оған тек тексерілген деректерді дайындайды.',
      flow: [['Сіздің сұранысыңыз', 'Жұмыс түрі, аудан, бюджет, аймақ, климат және үш басымдыққа дейін.'], ['Өз білім базамыз', 'SmartBuild Google кестесіндегі жазбалар: сипаттамалар, бағалар, шектеулер және дереккөздер.'], ['Gemini талдауы', 'Модель үміткерлерді басымдықтар мен климат бойынша салыстырып, 2–3 ең жақсысын таңдайды. Деректерді ойлап табуға тыйым салынған.'], ['Нәтиже және пікір', 'Карточкалар, кесте, RU және KZ тіліндегі қорытынды ұсыныс. Пікіріңіз кестеге сақталады.']],
      kv: [['ЖИ моделі', 'Gemini API арқылы Google Gemini (Flash отбасы); нақты идентификатор сервер баптауларында беріледі'], ['Кілт қайда сақталады', 'Тек Vercel орта айнымалыларында — браузерге түспейді'], ['Білім базасы', 'Google кестесі (жарияланған CSV) + materials.json резервтік көшірмесі'], ['Ойдан шығарудан қорғау', 'ЖИ-ге тек база жазбалары беріледі; салыстыру кестесі ЖИ мәтінінен емес, базадан құрылады'], ['ЖИ қолжетімсіз болса', '«Резервтік режим — жасанды интеллект қолжетімсіз» деген жазбамен формула нәтижесі көрсетіледі']],
      kb_load_err: 'Базаны серверден жүктеу мүмкін болмады — жергілікті көшірме көрсетілді.'
    }
  };

  const REGIONS = [
    ['astana', 'Астана', 'Астана', 'cold'], ['almaty', 'Алматы', 'Алматы', 'moderate'], ['shymkent', 'Шымкент', 'Шымкент', 'hot_dry'],
    ['karaganda', 'Караганда', 'Қарағанды', 'cold'], ['aktobe', 'Актобе', 'Ақтөбе', 'cold'], ['atyrau', 'Атырау', 'Атырау', 'hot_dry'],
    ['aktau', 'Актау', 'Ақтау', 'hot_dry'], ['uralsk', 'Уральск', 'Орал', 'cold'], ['kostanay', 'Костанай', 'Қостанай', 'cold'],
    ['pavlodar', 'Павлодар', 'Павлодар', 'cold'], ['petropavl', 'Петропавловск', 'Петропавл', 'cold'], ['kokshetau', 'Кокшетау', 'Көкшетау', 'cold'],
    ['oskemen', 'Усть-Каменогорск', 'Өскемен', 'cold'], ['semey', 'Семей', 'Семей', 'cold'], ['taraz', 'Тараз', 'Тараз', 'moderate'],
    ['kyzylorda', 'Кызылорда', 'Қызылорда', 'hot_dry'], ['turkistan', 'Туркестан', 'Түркістан', 'hot_dry'], ['taldykorgan', 'Талдыкорган', 'Талдықорған', 'moderate'],
    ['zhezkazgan', 'Жезказган', 'Жезқазған', 'cold'], ['konaev', 'Конаев', 'Қонаев', 'moderate']
  ];
  const CATS = ['walls', 'insulation', 'roofing', 'floors', 'facade'];
  const CLIMS = ['cold', 'moderate', 'hot_dry', 'humid'];
  const CRITS = ['strength', 'price', 'thermal', 'moisture', 'fire', 'durability'];
  const UNIT = { m2: 'м²', m3: 'м³', pcs: 'шт', sheet: 'лист', pack: 'уп.', kg: 'кг' };

  // ---------- Состояние ----------
  const state = {
    lang: load('sb_lang') === 'kk' ? 'kk' : 'ru',
    step: 1, category: null, climate: 'cold', climateAuto: true,
    priorities: [], materials: null, dataSource: 'local', last: null, rating: null
  };

  const $ = s => document.querySelector(s);
  const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
  const t = () => T[state.lang];
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function esc(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function fmtNum(n) { return Number(n).toLocaleString('ru-RU').replace(/,/g, ' '); }
  function fmtKZT(n) { return n === null || n === undefined ? null : fmtNum(Math.round(n)) + ' ₸'; }
  function plural(n, a, b, c) { const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return b; return c; }
  function L(m, base) { return m[base + '_' + state.lang] || m[base + '_ru'] || ''; }
  function tx(o) { return (o && (o[state.lang] || o.ru)) || ''; }
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------- Данные ----------
  async function getMaterials() {
    if (state.materials) return state.materials;
    try {
      const r = await fetch('/api/materials');
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      state.materials = j.materials; state.dataSource = j.source;
    } catch (e) {
      const r = await fetch('/materials.json');
      state.materials = await r.json(); state.dataSource = 'local'; state.kbError = true;
    }
    return state.materials;
  }

  // ---------- i18n ----------
  function applyLang() {
    document.documentElement.lang = state.lang === 'kk' ? 'kk' : 'ru';
    $$('[data-i18n]').forEach(el => { const v = t()[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
    $$('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
    renderCats(); renderRegion(); renderClimate(); renderPrios(); renderAbout();
    if ($('#view-kb').classList.contains('active')) renderKB().catch(() => { $('#kbGrid').textContent = t().run_error; });
    if (state.last) renderResult(state.last);
    if ($('#view-history').classList.contains('active')) renderHistory();
  }

  // ---------- Мастер ----------
  function renderCats() {
    const counts = {};
    (state.materials || []).forEach(m => { counts[m.category] = (counts[m.category] || 0) + 1; });
    $('#catGrid').innerHTML = CATS.map(c => `
      <button class="cat ${state.category === c ? 'selected' : ''}" data-cat="${c}" type="button">
        <span class="ico">${I[c]}</span><span class="t">${esc(t().cat[c])}</span>
        <span class="d">${esc(t().cat_d[c])}</span>
        ${counts[c] ? `<span class="cnt">${esc(t().materials_n(counts[c]))}</span>` : ''}
      </button>`).join('');
  }
  function renderRegion() {
    const sel = $('#region'); const cur = sel.value || 'astana';
    sel.innerHTML = REGIONS.map(r => `<option value="${r[0]}">${esc(state.lang === 'kk' ? r[2] : r[1])}</option>`).join('');
    sel.value = cur;
  }
  function renderClimate() {
    $('#climateSeg').innerHTML = CLIMS.map(c => `<button type="button" class="seg ${state.climate === c ? 'selected' : ''}" data-clim="${c}">${I[c]}<span>${esc(t().clim[c])}</span></button>`).join('');
    $('#climateHint').textContent = state.climateAuto ? t().climate_auto : '';
  }
  function relevant() { return state.category ? SBEngine.RELEVANT[state.category] : CRITS; }
  function renderPrios() {
    const rel = relevant();
    $('#prioGrid').innerHTML = CRITS.map(c => {
      const idx = state.priorities.indexOf(c), on = idx !== -1, na = rel.indexOf(c) === -1;
      const full = state.priorities.length >= 3 && !on;
      return `<button type="button" class="prio ${on ? 'selected' : ''} ${full ? 'disabled' : ''} ${na ? 'na' : ''}" data-prio="${c}" ${na ? 'disabled' : ''}>
        <span class="ico">${I[c]}</span><span><span class="t">${esc(t().crit[c])}</span><span class="d">${esc(na ? t().crit_na : t().crit_d[c])}</span></span>
        <span class="order">${on ? idx + 1 : ''}</span></button>`;
    }).join('');
  }
  function goStep(n) {
    state.step = n;
    $$('.step').forEach(s => s.classList.toggle('active', +s.dataset.step === n));
    $$('#stepper li').forEach(li => { const k = +li.dataset.step; li.classList.toggle('active', k === n); li.classList.toggle('done', k < n); });
    $('#btnBack').hidden = n === 1; $('#btnNext').hidden = n === 3; $('#btnRun').hidden = n !== 3;
    ['#err2', '#err3'].forEach(e => { $(e).hidden = true; });
    if (n === 3) renderPrios();
    $('#wizard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function parseBudget() {
    const raw = $('#budget').value.replace(/[\s ₸,]/g, '');
    if (!raw) return { ok: true, value: null };
    const n = Number(raw); return Number.isFinite(n) && n >= 0 && n <= 1e11 ? { ok: true, value: n } : { ok: false };
  }
  function validate2() {
    const area = Number(String($('#area').value).replace(',', '.'));
    if (!Number.isFinite(area) || area < 1 || area > 100000) return t().err_area;
    if (!parseBudget().ok) return t().err_budget;
    return null;
  }
  function showErr(id, msg) { const e = $(id); e.textContent = msg; e.hidden = !msg; }

  // ---------- Запрос ----------
  async function run() {
    if ($('#btnRun').disabled) return;
    if (!state.category) { show('select'); goStep(1); return; }
    const inputError = validate2();
    if (inputError) { show('select'); goStep(2); return showErr('#err2', inputError); }
    if (!state.priorities.length) return showErr('#err3', t().err_prio);
    const reg = REGIONS.find(r => r[0] === $('#region').value) || REGIONS[0];
    const input = {
      category: state.category, area_m2: Number(String($('#area').value).replace(',', '.')),
      budget_kzt: parseBudget().value, region: reg[1], region_id: reg[0], climate: state.climate,
      priorities: state.priorities.slice(), lang: state.lang
    };
    const steps = t().load_steps;
    $('#loaderSteps').innerHTML = steps.map(s => `<li>${esc(s)}</li>`).join('');
    $('#loader').hidden = false; $('#btnRun').disabled = true;
    const lis = $$('#loaderSteps li');
    let i = 0; lis[0].classList.add('active');
    const ticker = setInterval(() => { if (i < lis.length - 1) { lis[i].classList.replace('active', 'done'); i++; lis[i].classList.add('active'); } }, 1400);
    const t0 = Date.now();
    let data;
    try {
      try {
        const ctrl = new AbortController();
        const timeout = setTimeout(() => ctrl.abort(), 32000);
        try {
          const r = await fetch('/api/recommend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input), signal: ctrl.signal });
          if (!r.ok) throw new Error('HTTP ' + r.status);
          data = await r.json();
        } finally { clearTimeout(timeout); }
      } catch (e) {
        // Сервер недоступен — локальный резервный расчёт (явно помечается)
        const mats = await getMaterials();
        const ranking = SBEngine.rank(mats, input);
        const byId = {}; mats.forEach(m => { byId[m.id] = m; });
        data = { mode: 'fallback', reason: 'network', ranking, materials: ranking.results.slice(0, 6).map(x => byId[x.id]), data_source: 'local' };
      }
      const wait = Math.max(0, 2200 - (Date.now() - t0)); await sleep(wait);
      clearInterval(ticker); lis.forEach(li => { li.classList.remove('active'); li.classList.add('done'); }); await sleep(300);
      $('#loader').hidden = true; $('#btnRun').disabled = false;
      state.last = { input, data, saved_at: new Date().toISOString() }; state.rating = null;
      const history = readHistory(); history.unshift(state.last); save('sb_history', JSON.stringify(history.slice(0, 10)));
      renderResult(state.last); show('result');
    } catch (e) { showErr('#err3', t().run_error); }
    finally { clearInterval(ticker); $('#loader').hidden = true; $('#btnRun').disabled = false; }
  }

  // ---------- Резервный текст (без ИИ) ----------
  function buildFallback(data, input) {
    const byId = {}; data.materials.forEach(m => { byId[m.id] = m; });
    const top = data.ranking.results.slice(0, Math.min(3, data.ranking.results.length));
    const crits = input.priorities.map(p => t().crit[p]).join(', ');
    const recs = top.map((r, idx) => {
      const m = byId[r.id], pv = t().fb_pro_val, pros = [], cons = [];
      Object.keys(r.criteria).forEach(c => {
        const v = r.criteria[c]; if (v === null || v === undefined) return;
        if (v >= 0.66) {
          if (c === 'thermal' && m.lambda_w_mk !== null) pros.push(pv.thermal(m.lambda_w_mk));
          if (c === 'strength' && m.strength_note) pros.push(pv.strength(m.strength_note));
          if (c === 'moisture' && m.frost_cycles) pros.push(pv.frost(m.frost_cycles));
          if (c === 'moisture' && m.water_absorption !== null && !m.frost_cycles) pros.push(pv.water(m.water_absorption + ' ' + m.water_absorption_unit));
          if (c === 'fire' && m.fire_class) pros.push(pv.fire(m.fire_class));
          if (c === 'durability' && lifeText(m)) pros.push(pv.life(lifeText(m)));
          if (c === 'durability' && m.wear_class) pros.push(pv.wear(m.wear_class));
          if (c === 'price' && r.cost_per_m2) pros.push(pv.price(fmtKZT(r.cost_per_m2)));
        }
      });
      if (r.missing.length) cons.push(t().fb_con_missing(r.missing.map(c => t().crit[c].toLowerCase()).join(', ')));
      if (r.budget_status === 'over') cons.push(t().fb_con_over);
      const limAll = L(m, 'limitations'); const dot = limAll.indexOf('. ');
      const lim = dot === -1 ? limAll : limAll.slice(0, dot + 1); if (lim) cons.push(lim);
      return { id: r.id, rank: idx + 1, fit_score: r.score, why: idx === 0 ? t().fb_why_best(L(m, 'name'), crits) : L(m, 'applications'), pros: [...new Set(pros)].slice(0, 4), cons: cons.slice(0, 3), budget_note: '' };
    });
    return { summary: '', recommendations: recs, final: { id: recs[0] && recs[0].id, text: recs[0] ? t().fb_final(L(byId[recs[0].id], 'name')) : '' }, data_gaps: '' };
  }

  function lifeText(m) {
    const parts = [];
    if (m.warranty_years) parts.push(t().warranty + ' ' + m.warranty_years + ' ' + t().years);
    if (m.service_life_years) parts.push(t().life + ' ' + m.service_life_years + ' ' + t().years);
    return parts.join(' · ');
  }

  // ---------- Результат ----------
  function renderResult(st) {
    const { input, data } = st;
    const root = $('#resultRoot');
    const reg = REGIONS.find(r => r[0] === input.region_id) || REGIONS[0];
    const chips = `<div class="chips">
      <span class="chip">${I[input.category]}${esc(t().cat[input.category])}</span>
      <span class="chip">${I.ruler}${esc(fmtNum(input.area_m2))} м²</span>
      <span class="chip">${I.wallet}${input.budget_kzt !== null ? esc(fmtKZT(input.budget_kzt)) : esc(t().bst.no_budget)}</span>
      <span class="chip">${I.pin}${esc(state.lang === 'kk' ? reg[2] : reg[1])} · ${esc(t().clim[input.climate])}</span>
      ${input.priorities.map((p, i) => `<span class="chip">${I[p]}${i + 1}. ${esc(t().crit[p])}</span>`).join('')}
    </div>`;

    if (!data.materials || !data.materials.length) {
      root.innerHTML = `<div class="result-head"><div><h1>${esc(t().res_title)}</h1>${chips}</div></div><div class="mode fallback">${I.warn}<div><strong>${esc(t().reasons.no_materials)}</strong></div></div>${actions()}`;
      bindActions(); return;
    }

    const isAI = data.mode === 'ai';
    const res = isAI ? data.ai : buildFallback(data, input);
    const byId = {}; data.materials.forEach(m => { byId[m.id] = m; });
    const rk = {}; data.ranking.results.forEach(r => { rk[r.id] = r; });
    const recs = res.recommendations.filter(r => byId[r.id]);

    const mode = isAI
      ? `<div class="mode ai">${I.spark}<div><strong>${esc(t().mode_ai)}</strong><p class="muted">${esc(t().mode_ai_d(data.model))} · ${esc(t().data_src[data.data_source] || '')}</p></div></div>`
      : `<div class="mode fallback">${I.warn}<div><strong>${esc(t().mode_fb)}</strong><p>${esc(t().mode_fb_d(t().reasons[data.reason] || data.reason))} ${esc(t().data_src[data.data_source] || '')}</p></div></div>`;

    const summary = isAI && tx(res.summary) ? `<div class="summary">${esc(tx(res.summary))}</div>` : '';

    const cards = recs.map(r => {
      const m = byId[r.id], e = rk[r.id] || {};
      const fit = r.fit_score !== null && r.fit_score !== undefined ? r.fit_score : e.score;
      const why = typeof r.why === 'string' ? r.why : tx(r.why);
      const pros = r.pros.map(p => typeof p === 'string' ? p : tx(p)).filter(Boolean);
      const cons = r.cons.map(p => typeof p === 'string' ? p : tx(p)).filter(Boolean);
      const bnote = typeof r.budget_note === 'string' ? r.budget_note : tx(r.budget_note);
      return `<article class="card rec ${r.rank === 1 ? 'best' : ''}">
        <div class="rec-top"><div><span class="rank">${r.rank === 1 ? I.award.replace('<svg', '<svg width="14" height="14"') : ''}${esc(t().rank_n(r.rank))}</span>
          <h3>${esc(L(m, 'name'))}</h3><div class="type">${esc(L(m, 'type'))}</div></div>
          <div class="ring" style="--p:${fit || 0}"><span title="${esc(t().fit)}">${fit !== null && fit !== undefined ? fit + '%' : '—'}</span></div></div>
        <div class="cost">
          <div class="row"><span>${esc(t().per_m2)}</span><b>${e.cost_per_m2 ? esc(fmtKZT(e.cost_per_m2)) : '<span class="na">' + esc(t().nodata) + '</span>'}</b></div>
          <div class="row"><span>${esc(t().total(input.area_m2))}</span><b>${e.total_cost ? esc(fmtKZT(e.total_cost)) : '<span class="na">' + esc(t().nodata) + '</span>'}</b></div>
          <div><span class="bstat ${e.budget_status}">${esc(t().bst[e.budget_status] || '')}</span></div>
        </div>
        ${why ? `<p class="why">${esc(why)}</p>` : ''}
        ${pros.length ? `<div class="pc pros"><h4>${esc(t().pros)}</h4><ul>${pros.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
        ${cons.length ? `<div class="pc cons"><h4>${esc(t().cons)}</h4><ul>${cons.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : ''}
        ${bnote ? `<div class="note">${esc(bnote)}</div>` : ''}
      </article>`;
    }).join('');

    const finalM = byId[res.final.id] || byId[recs[0].id];
    const finalText = typeof res.final.text === 'string' ? res.final.text : tx(res.final.text);
    const gaps = isAI ? tx(res.data_gaps) : '';

    root.innerHTML = `
      <div class="result-head"><div><h1>${esc(t().res_title)}</h1>${chips}</div></div>
      ${mode}${summary}<p class="report-note">${esc(t().cost_note)}</p>
      <div class="rec-grid ${recs.length === 2 ? 'two' : ''}">${cards}</div>
      <section class="card block final"><div class="block-title">${I.award}<h2>${esc(t().final_title)}</h2></div>
        <div class="pick">${I.spark}${esc(L(finalM, 'name'))}</div><p>${esc(finalText)}</p>
        ${gaps ? `<div class="gaps">${I.warn}<div><b>${esc(t().gaps)}:</b> ${esc(gaps)}</div></div>` : ''}
      </section>
      <section class="card block"><div class="block-title">${I.table}<h2>${esc(t().cmp_title)}</h2></div>
        <p class="muted small">${esc(t().cmp_note)}</p>${table(recs.map(r => byId[r.id]), rk, input)}</section>
      <section class="card block"><div class="block-title">${I.book}<h2>${esc(t().src_title)}</h2></div>
        <ul class="sources">${recs.map(r => { const m = byId[r.id]; return `<li><span>•</span><span><a href="${esc(m.source_url)}" target="_blank" rel="noopener">${esc(m.source_title)}</a>${m.price_source_url ? ` · <a href="${esc(m.price_source_url)}" target="_blank" rel="noopener">${esc(t().price)}</a>` : ''} <span class="d">${esc(t().checked)}: ${esc(m.checked_date)}</span></span></li>`; }).join('')}</ul></section>
      <section class="card block"><div class="block-title">${I.chat}<h2>${esc(t().fb_title)}</h2></div>
        <div class="feedback">
          <div class="fb-btns"><button class="fb up ${state.rating === 'useful' ? 'selected' : ''}" data-rate="useful">${I.up}${esc(t().fb_up)}</button>
          <button class="fb down ${state.rating === 'not_useful' ? 'selected' : ''}" data-rate="not_useful">${I.down}${esc(t().fb_down)}</button></div>
          <textarea id="fbComment" maxlength="1000" placeholder="${esc(t().fb_comment)}"></textarea>
          <div><button class="btn primary" id="fbSend">${esc(t().fb_send)}</button></div>
          <div id="fbStatus"></div>
        </div></section>
      ${actions()}`;
    bindActions(); bindFeedback(recs, res, data, input);
  }

  function table(ms, rk, input) {
    const n = SBEngine.num;
    const rows = [
      ['type', m => esc(L(m, 'type'))],
      ['cost', m => rk[m.id].cost_per_m2 ? fmtKZT(rk[m.id].cost_per_m2) + `<div class="muted small">${m.price_kzt ? esc(fmtKZT(m.price_kzt) + ' / ' + (UNIT[m.price_unit] || m.price_unit)) : ''}</div>` : null, m => rk[m.id].cost_per_m2, 'min'],
      ['total', m => rk[m.id].total_cost ? fmtKZT(rk[m.id].total_cost) : null, m => rk[m.id].total_cost, 'min'],
      ['budget', m => `<span class="bstat ${rk[m.id].budget_status}">${esc(t().bst[rk[m.id].budget_status])}</span>`],
      ['lambda', m => n(m.lambda_w_mk) !== null ? m.lambda_w_mk + ' Вт/(м·К)<div class="muted small">' + esc(m.lambda_condition) + '</div>' : null, m => n(m.lambda_w_mk), 'min'],
      ['strength', m => m.strength_note ? esc(m.strength_note) : null, m => n(m.strength_mpa), 'max'],
      ['frost', m => n(m.frost_cycles) !== null ? 'F' + m.frost_cycles + ' (' + m.frost_cycles + ' ' + t().cycles + ')' : null, m => n(m.frost_cycles), 'max'],
      ['water', m => n(m.water_absorption) !== null ? m.water_absorption + ' ' + esc(m.water_absorption_unit) : null],
      ['fire', m => m.fire_class ? esc(m.fire_class) : null],
      ['life', m => lifeText(m) || null, m => Math.max(n(m.warranty_years) || 0, n(m.service_life_years) || 0) || null, 'max'],
      ['wear', m => m.wear_class ? esc(m.wear_class) : null, m => n(m.wear_class), 'max'],
      ['thick', m => n(m.thickness_mm) !== null ? m.thickness_mm + ' мм' : null],
      ['density', m => n(m.density_kg_m3) !== null ? m.density_kg_m3 + ' кг/м³' : null],
      ['lim', m => `<span class="small">${esc(L(m, 'limitations'))}</span>`],
      ['src', m => `<a href="${esc(m.source_url)}" target="_blank" rel="noopener" class="small">${esc(m.source_title)}</a><div class="muted small">${esc(t().checked)}: ${esc(m.checked_date)}</div>`]
    ];
    const head = `<thead><tr><th></th>${ms.map((m, i) => `<th>${i === 0 ? '★ ' : ''}${esc(L(m, 'name'))}</th>`).join('')}</tr></thead>`;
    const body = rows.map(([key, fmt, val, dir]) => {
      const cells = ms.map(fmt);
      if (cells.every(c => c === null)) return '';
      let bestIdx = -1;
      if (val) {
        const vals = ms.map(val).map(v => (v === null || v === undefined || !isFinite(v)) ? null : v);
        const present = vals.filter(v => v !== null);
        if (present.length >= 2 && new Set(present).size > 1) {
          const target = dir === 'min' ? Math.min(...present) : Math.max(...present);
          bestIdx = vals.indexOf(target);
        }
      }
      return `<tr><th>${esc(t().rows[key])}</th>${cells.map((c, i) => `<td class="${i === bestIdx ? 'best' : ''} ${i === 0 ? 'col-best' : ''}">${c === null ? `<span class="na">${esc(t().nodata)}</span>` : c}</td>`).join('')}</tr>`;
    }).join('');
    return `<div class="table-wrap"><table class="cmp">${head}<tbody>${body}</tbody></table></div>`;
  }

  function actions() {
    return `<div class="result-actions"><button class="btn primary" id="btnNew">${I.spark.replace('<svg', '<svg width="18" height="18"')}${esc(t().new_search)}</button><button class="btn ghost" id="btnPDF">${esc(t().export_pdf)}</button><button class="btn ghost" id="btnChange">${esc(t().change)}</button></div>`;
  }
  function bindActions() {
    const n = $('#btnNew'), c = $('#btnChange');
    if ($('#btnPDF')) $('#btnPDF').onclick = () => window.print();
    if (n) n.onclick = () => { state.category = null; state.priorities = []; state.last = null; renderCats(); goStep(1); show('select'); };
    if (c) c.onclick = () => { show('select'); goStep(2); };
  }
  function bindFeedback(recs, res, data, input) {
    $$('.fb').forEach(b => b.onclick = () => { state.rating = b.dataset.rate; $$('.fb').forEach(x => x.classList.toggle('selected', x === b)); });
    $('#fbSend').onclick = async () => {
      const st = $('#fbStatus');
      if (!state.rating) { st.className = 'fb-status warn'; st.textContent = t().fb_pick; return; }
      const payload = {
        rating: state.rating, comment: $('#fbComment').value, lang: state.lang, category: input.category, region: input.region,
        climate: input.climate, area_m2: input.area_m2, budget_kzt: input.budget_kzt, priorities: input.priorities,
        recommended: recs.map(r => r.id), final_choice: res.final.id, mode: data.mode, model: data.model || ''
      };
      try { const arr = JSON.parse(load('sb_feedback') || '[]'); arr.push(Object.assign({ ts: new Date().toISOString() }, payload)); save('sb_feedback', JSON.stringify(arr.slice(-50))); } catch (e) { /* ignore */ }
      $('#fbSend').disabled = true;
      try {
        const r = await fetch('/api/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.stored) { st.className = 'fb-status ok'; st.textContent = t().fb_ok; }
        else if (r.status === 503) { st.className = 'fb-status warn'; st.textContent = t().fb_noconf; $('#fbSend').disabled = false; }
        else throw new Error('x');
      } catch (e) { st.className = 'fb-status warn'; st.textContent = t().fb_err; $('#fbSend').disabled = false; }
    };
  }

  function readHistory() {
    try { const items = JSON.parse(load('sb_history') || '[]'); return Array.isArray(items) ? items.filter(x => x && x.input && x.data && x.data.ranking && Array.isArray(x.data.materials)).slice(0, 10) : []; } catch (e) { return []; }
  }
  function renderHistory() {
    const items = readHistory();
    $('#historyRoot').innerHTML = `<h1>${esc(t().history_title)}</h1><p class="muted">${esc(t().history_note)}</p><div class="history-list">${items.length ? items.map((item, i) => `<article class="card history-item"><h2>${esc(item.title || t().cat[item.input.category] || '')} · ${esc(fmtNum(item.input.area_m2))} м²</h2><p>${esc(item.input.region)} · ${esc(item.saved_at || '')} · ${esc(item.data.mode === 'ai' ? t().mode_ai : t().mode_fb)}</p><label class="field"><span>${esc(t().history_name)}</span><input data-history-name="${i}" aria-label="${esc(t().history_name)} ${i + 1}" maxlength="80" value="${esc(item.title || '')}"></label><div class="result-actions"><button class="btn ghost" data-history-save-name="${i}">${esc(t().history_save_name)}</button><button class="btn primary" data-history-open="${i}">${esc(t().open_result)}</button><button class="btn ghost" data-history-delete="${i}">${esc(t().delete_result)}</button></div></article>`).join('') : `<p>${esc(t().history_empty)}</p>`}</div><div class="result-actions"><button class="btn ghost" id="exportFeedback">${esc(t().export_feedback)}</button></div>`;
    $$('[data-history-open]').forEach(b => b.onclick = () => { state.last = items[Number(b.dataset.historyOpen)]; state.category = state.last.input.category; state.priorities = state.last.input.priorities.slice(); state.rating = null; $('#area').value = state.last.input.area_m2; $('#budget').value = state.last.input.budget_kzt === null ? '' : fmtNum(state.last.input.budget_kzt); $('#region').value = state.last.input.region_id; state.climate = state.last.input.climate; state.climateAuto = false; renderClimate(); renderResult(state.last); show('result'); });
    $$('[data-history-save-name]').forEach(b => b.onclick = () => {
      const i = Number(b.dataset.historySaveName);
      const field = $(`[data-history-name="${i}"]`);
      items[i].title = field.value.trim().slice(0, 80);
      save('sb_history', JSON.stringify(items)); renderHistory();
    });
    $$('[data-history-delete]').forEach(b => b.onclick = () => { items.splice(Number(b.dataset.historyDelete), 1); save('sb_history', JSON.stringify(items)); renderHistory(); });
    $('#exportFeedback').onclick = () => {
      const blob = new Blob([load('sb_feedback') || '[]'], { type: 'application/json' });
      const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'SmartBuild_feedback.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }

  // ---------- База ----------
  let kbFilter = 'all';
  async function renderKB() {
    const mats = await getMaterials();
    const src = $('#kbSource');
    src.textContent = (t().data_src[state.dataSource] || '') + ' · ' + mats.length;
    src.className = 'badge' + (state.dataSource === 'sheets' ? '' : ' warn');
    $('#kbFilter').innerHTML = ['all'].concat(CATS).map(c => `<button class="filter ${kbFilter === c ? 'active' : ''}" data-f="${c}">${esc(c === 'all' ? t().kb_all : t().cat[c])}</button>`).join('');
    const list = mats.filter(m => kbFilter === 'all' || m.category === kbFilter);
    const n = SBEngine.num;
    const dash = `<span class="na">${esc(t().nodata)}</span>`;
    $('#kbGrid').innerHTML = (state.kbError ? `<p class="error">${esc(t().kb_load_err)}</p>` : '') + list.map(m => {
      const cpm = SBEngine.costPerM2(m);
      const props = [
        [t().rows.cost, cpm ? fmtKZT(cpm) : dash],
        [t().rows.lambda, n(m.lambda_w_mk) !== null ? m.lambda_w_mk + ' Вт/(м·К)' : dash],
        [t().rows.strength, m.strength_note ? esc(m.strength_note).slice(0, 40) : dash],
        [t().rows.frost, n(m.frost_cycles) !== null ? 'F' + m.frost_cycles : dash],
        [t().rows.water, n(m.water_absorption) !== null ? m.water_absorption + ' ' + esc(m.water_absorption_unit.split(' ')[0]) : dash],
        [t().rows.fire, m.fire_class ? esc(m.fire_class).slice(0, 34) : dash],
        [t().rows.life, lifeText(m) ? esc(lifeText(m)) : dash]
      ];
      return `<article class="card kb-card"><div class="top"><div><div class="muted small">${esc(t().cat[m.category])}</div><h3>${esc(L(m, 'name'))}</h3></div><span class="status ${m.data_status}">${esc(t().status[m.data_status] || m.data_status)}</span></div>
        <dl class="props">${props.map(p => `<dt>${esc(p[0])}</dt><dd>${p[1]}</dd>`).join('')}</dl>
        <p class="lim">${esc(L(m, 'limitations'))}</p>
        <div class="src"><a href="${esc(m.source_url)}" target="_blank" rel="noopener">${esc(m.source_title)}</a><div class="muted">${esc(t().checked)}: ${esc(m.checked_date)}</div></div></article>`;
    }).join('');
  }

  function renderAbout() {
    $('#aboutRoot').innerHTML = `<h1>${esc(t().about_title)}</h1><p class="muted" style="max-width:760px">${esc(t().about_sub)}</p>
      <div class="flow">${t().flow.map((f, i) => `<div class="card fstep ${i === 2 ? 'ai' : ''}"><div class="n">${i + 1}</div><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join('')}</div>
      <div class="card block"><dl class="kv">${t().kv.map(k => `<dt>${esc(k[0])}</dt><dd>${esc(k[1])}</dd>`).join('')}</dl></div>`;
  }

  // ---------- Навигация ----------
  function show(view) {
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
    $$('.navlink').forEach(b => b.classList.toggle('active', b.dataset.nav === view || (view === 'result' && b.dataset.nav === 'select')));
    if (view === 'kb') renderKB().catch(() => { $('#kbGrid').textContent = t().run_error; });
    if (view === 'history') renderHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- События ----------
  document.addEventListener('click', e => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { e.preventDefault(); const v = nav.dataset.nav; if (v === 'select' && state.last && nav.classList.contains('navlink')) show('result'); else show(v); return; }
    const lb = e.target.closest('.lang-btn');
    if (lb) { state.lang = lb.dataset.lang; save('sb_lang', state.lang); applyLang(); return; }
    const cat = e.target.closest('[data-cat]');
    if (cat) { state.category = cat.dataset.cat; state.priorities = state.priorities.filter(p => relevant().indexOf(p) !== -1); renderCats(); setTimeout(() => goStep(2), 220); return; }
    const cl = e.target.closest('[data-clim]');
    if (cl) { state.climate = cl.dataset.clim; state.climateAuto = false; renderClimate(); return; }
    const pr = e.target.closest('[data-prio]');
    if (pr && !pr.disabled) {
      const c = pr.dataset.prio, i = state.priorities.indexOf(c);
      if (i !== -1) state.priorities.splice(i, 1); else if (state.priorities.length < 3) state.priorities.push(c);
      $('#err3').hidden = true; renderPrios(); return;
    }
    const f = e.target.closest('[data-f]');
    if (f) { kbFilter = f.dataset.f; renderKB().catch(() => { $('#kbGrid').textContent = t().run_error; }); }
  });
  $('#btnNext').onclick = () => {
    if (state.step === 1) { if (!state.category) { alertInline(); return; } goStep(2); return; }
    if (state.step === 2) { const err = validate2(); if (err) return showErr('#err2', err); goStep(3); }
  };
  function alertInline() { const g = $('#catGrid'); g.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); }
  $('#btnBack').onclick = () => goStep(Math.max(1, state.step - 1));
  $('#btnRun').onclick = run;
  $('#region').onchange = () => { const r = REGIONS.find(x => x[0] === $('#region').value); if (r) { state.climate = r[3]; state.climateAuto = true; renderClimate(); } };
  $('#budget').addEventListener('input', e => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = digits ? fmtNum(Number(digits)) : '';
  });

  // ---------- Старт ----------
  applyLang();
  getMaterials().then(() => renderCats()).catch(() => { state.kbError = true; });
})();
