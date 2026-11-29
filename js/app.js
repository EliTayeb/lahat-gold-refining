'use strict';
/* global SUPPLIER, GHS, CHEMICALS, CHEM_ALT, EQUIP_GROUPS, EQUIPMENT, OTHER_ITEMS, VIDEOS, STEPS, TROUBLE, EMERGENCY, PHONES, REFS */

/* ================= UI strings ================= */
const UI = {
  skip: { he: 'דלג לתוכן', ru: 'К содержанию' },
  brandTitle: { he: 'זיקוק זהב במי מלך', ru: 'Аффинаж золота царской водкой' },
  brandSub: { he: 'להט תכשיטנים · מדריך רכש ונוהל עבודה', ru: 'Лахат · закупка и рабочая инструкция' },
  navStart: { he: 'התחלה', ru: 'Начало' },
  navBuy: { he: '🛒 רכש', ru: '🛒 Закупка' },
  navProcess: { he: '⚗️ תהליך', ru: '⚗️ Процесс' },
  navTrouble: { he: 'תקלות', ru: 'Проблемы' },
  navEmergency: { he: '🚨 חירום', ru: '🚨 Авария' },
  navLog: { he: 'יומן', ru: 'Журнал' },
  navRefs: { he: 'מקורות', ru: 'Источники' },

  heroTitle: { he: 'מגרוטאות 14K–21K לזהב 24K', ru: 'Из лома 585–875 в золото 999' },
  heroLead: {
    he: 'המדריך מחולק לשני חלקים: קודם קונים את כל מה שצריך (עם רשימה מוכנה והודעה לספק), ואז מבצעים את הזיקוק שלב אחר שלב. הכמויות בכל שלב מחושבות אוטומטית לפי משקל האצווה.',
    ru: 'Инструкция из двух частей: сначала закупаем всё нужное (готовый список и сообщение поставщику), затем проводим аффинаж шаг за шагом. Количества на каждом шаге считаются автоматически по весу партии.',
  },
  phase1: { he: 'קונים', ru: 'Закупаем' },
  phase1d: { he: 'רשימת רכש עם תמונות, מק"טים והודעה מוכנה לספק', ru: 'Список с фото, артикулами и готовым сообщением поставщику' },
  phase2: { he: 'מזקקים', ru: 'Очищаем' },
  phase2d: { he: '12 שלבים עם כמויות, צבעים שצריך לראות וסרטונים', ru: '12 шагов с количествами, цветами-ориентирами и видео' },
  flowTitle: { he: 'התהליך במבט אחד', ru: 'Процесс одним взглядом' },
  rulesTitle: { he: '⚠️ 8 כללי ברזל', ru: '⚠️ 8 железных правил' },
  readyTitle: { he: 'לפני האצווה הראשונה', ru: 'Перед первой партией' },
  readyLead: { he: 'לסמן כשמוכן. נשמר במכשיר הזה.', ru: 'Отмечайте, когда готово. Сохраняется на этом устройстве.' },
  overviewVideos: { he: '🎬 לצפות לפני שמתחילים – כל התהליך', ru: '🎬 Посмотреть перед началом – весь процесс' },

  buyTitle: { he: 'רכש – מה קונים ואיך מזמינים', ru: 'Закупка – что покупать и как заказывать' },
  buyLead: {
    he: 'כמעט הכול נקנה אצל ספק אחד. בוחרים כמה אצוות לכסות, מסמנים פריטים, ובסוף העמוד נבנית אוטומטית הודעה מוכנה לשליחה במייל או בוואטסאפ.',
    ru: 'Почти всё покупается у одного поставщика. Выберите, на сколько партий заказывать, отметьте позиции – внизу страницы автоматически соберётся готовое сообщение для e-mail или WhatsApp.',
  },
  supplierTag: { he: 'הספק המומלץ', ru: 'Рекомендуемый поставщик' },
  how1t: { he: 'כימיקלים – דרך "הצעת מחיר"', ru: 'Химикаты – через «запрос цены»' },
  how1: {
    he: 'חומצות וכימיקלים לא נמכרים בסל הקניות. ממלאים טופס הצעת מחיר: שם החומר, מספר CAS, כמות, אריזה ודרגת ניקיון. בטופס יש מקום ל-4 חומרים בלבד – לכן כאן אפשר להוריד קובץ מוכן ולצרף אותו לטופס, או פשוט לשלוח את ההודעה במייל.',
    ru: 'Кислоты и химикаты не продаются через корзину. Заполняется форма запроса цены: название, номер CAS, количество, упаковка и степень чистоты. В форме только 4 позиции – поэтому здесь можно скачать готовый файл и приложить его к форме, или просто отправить сообщение по e-mail.',
  },
  openQuote: { he: 'לפתוח את טופס הצעת המחיר ←', ru: 'Открыть форму запроса цены →' },
  how2t: { he: 'ציוד – לפי מק"ט', ru: 'Оборудование – по артикулу' },
  how2: {
    he: 'לכל פריט ציוד יש מק"ט (מספר קטלוגי) מהאתר של הספק. ההודעה המוכנה כוללת את כל המק"טים – ככה אין טעויות בגדלים.',
    ru: 'У каждой позиции есть артикул (מק"ט) с сайта поставщика. Готовое сообщение содержит все артикулы – так не будет ошибок с размерами.',
  },
  how3t: { he: 'לא מהספק הזה', ru: 'Не у этого поставщика' },
  how3: {
    he: 'מנדף כימי, נחושת, צמר פלדה וכור התכה – קונים בנפרד או לוקחים מקו היציקה. רשימה למטה.',
    ru: 'Вытяжной шкаф, медь, стальную вату и тигель – покупаем отдельно или берём в литейном цехе. Список ниже.',
  },
  plannerTitle: { he: '📦 כמה להזמין?', ru: '📦 Сколько заказывать?' },
  plannerBatches: { he: 'מספר אצוות של כ-100 גרם זהב טהור (כ-170 גרם 14K)', ru: 'Число партий по ~100 г чистого золота (~170 г 585-й)' },
  plannerInq: { he: 'נבצע אינקוורטציה (רוב ה-14K/18K הצהוב)', ru: 'Будем делать квартование (почти всё жёлтое 585/750)' },
  plannerNote: {
    he: 'הכמויות מעוגלות לגודל אריזה וכוללות זיקוק כפול (לטוהר 99.95%). אפשר לשנות כל כמות ידנית.',
    ru: 'Количества округлены до упаковки и рассчитаны на двойной аффинаж (для 99,95%). Любое количество можно изменить вручную.',
  },
  chemTitle: { he: 'כימיקלים (בהצעת מחיר)', ru: 'Химикаты (через запрос цены)' },
  chemLead: { he: 'לכל חומר מופיעים סימני הסכנה הרשמיים (GHS) – שיידעו גם מה מגיע.', ru: 'У каждого вещества – официальные знаки опасности (GHS), чтобы знать, что приедет.' },
  otherTitle: { he: 'לא מהספק הזה', ru: 'Не у этого поставщика' },
  include: { he: 'להזמין', ru: 'Заказать' },
  received: { he: 'הגיע ✓', ru: 'Получено ✓' },
  optional: { he: 'אופציונלי', ru: 'необязательно' },
  critical: { he: 'תנאי סף', ru: 'обязательно' },
  qty: { he: 'כמות', ru: 'Кол-во' },
  pcs: { he: 'יח\'', ru: 'шт.' },
  sku: { he: 'מק"ט', ru: 'Арт.' },
  cas: { he: 'CAS', ru: 'CAS' },
  grade: { he: 'דרגה', ru: 'Чистота' },
  pack: { he: 'אריזה', ru: 'Упаковка' },
  shop: { he: 'לעמוד המוצר ←', ru: 'Страница товара →' },
  where: { he: 'איפה', ru: 'Где' },
  copySku: { he: 'הועתק', ru: 'Скопировано' },
  altTitle: { he: 'תחליף זמני', ru: 'Временная замена' },
  catName: { he: 'שם בקטלוג', ru: 'Название в каталоге' },

  builderTitle: { he: '✉️ הודעת הזמנה מוכנה', ru: '✉️ Готовое сообщение для заказа' },
  builderLead: {
    he: 'ממלאים פרטים פעם אחת (נשמר במכשיר). ההודעה מתעדכנת לפי הפריטים שסומנו.',
    ru: 'Данные заполняются один раз (сохраняются на устройстве). Сообщение обновляется по отмеченным позициям.',
  },
  fName: { he: 'שם איש הקשר', ru: 'Имя контактного лица' },
  fCompany: { he: 'שם החברה', ru: 'Название компании' },
  fPhone: { he: 'טלפון', ru: 'Телефон' },
  fEmail: { he: 'דוא"ל', ru: 'E-mail' },
  fAddress: { he: 'כתובת למשלוח', ru: 'Адрес доставки' },
  fPermit: { he: 'מספר היתר רעלים (אם יש)', ru: 'Номер разрешения на ядовитые вещества (если есть)' },
  preview: { he: 'ההודעה (בעברית, לספק):', ru: 'Сообщение (на иврите, для поставщика):' },
  previewNote: { he: '', ru: 'Поставщик – израильская компания, поэтому текст на иврите.' },
  bCopy: { he: '📋 העתקת ההודעה', ru: '📋 Копировать сообщение' },
  bMail: { he: '✉️ פתיחה במייל', ru: '✉️ Открыть в почте' },
  bWa: { he: '💬 שליחה בוואטסאפ', ru: '💬 Отправить в WhatsApp' },
  bFile: { he: '⬇️ קובץ לטופס הצעת מחיר', ru: '⬇️ Файл для формы запроса' },
  builderHint: {
    he: 'כפתור המייל גם מעתיק את ההודעה – אם המייל נפתח ריק או חתוך, פשוט מדביקים (Ctrl+V). בוואטסאפ בוחרים את איש הקשר אצל הספק.',
    ru: 'Кнопка почты также копирует сообщение – если письмо открылось пустым или обрезанным, просто вставьте (Ctrl+V). В WhatsApp выберите контакт у поставщика.',
  },
  copied: { he: 'ההודעה הועתקה ✓', ru: 'Сообщение скопировано ✓' },
  sumLine: { he: 'בהודעה: {c} כימיקלים · {e} פריטי ציוד', ru: 'В сообщении: {c} химикатов · {e} позиций оборудования' },
  arrived: { he: 'הגיעו {r} מתוך {t}', ru: 'Получено {r} из {t}' },

  procTitle: { he: 'תהליך הזיקוק – שלב אחר שלב', ru: 'Процесс аффинажа – шаг за шагом' },
  procLead: {
    he: 'מזינים את משקל האצווה – וכל הכמויות בשלבים מתעדכנות. מסמנים כל שלב שהושלם.',
    ru: 'Введите вес партии – и все количества в шагах обновятся. Отмечайте каждый выполненный шаг.',
  },
  calcTitle: { he: '🧮 מחשבון אצווה', ru: '🧮 Калькулятор партии' },
  cWeight: { he: 'משקל הגרוטאות (גרם)', ru: 'Вес лома (г)' },
  cKarat: { he: 'קראט', ru: 'Проба' },
  cPath: { he: 'מסלול', ru: 'Путь' },
  cInq: { he: 'עם אינקוורטציה (מומלץ ל-14K/18K צהוב)', ru: 'С квартованием (рекомендуется для 585/750 жёлтого)' },
  cDirect: { he: 'ישר למי מלך (21K–22K או מעט כסף)', ru: 'Сразу в царскую водку (875–916 или мало серебра)' },
  rGold: { he: 'זהב טהור משוער', ru: 'Чистое золото (оценка)' },
  rAdd: { he: 'נחושת להוספה', ru: 'Добавить меди' },
  rPart: { he: 'חנקתית לאינקוורטציה', ru: 'Азотной на квартование' },
  rHcl: { he: 'HCl 32% למי מלך', ru: 'HCl 32% на царскую водку' },
  rHno3: { he: 'HNO₃ 65% למי מלך (מקס\')', ru: 'HNO₃ 65% на царскую водку (макс.)' },
  rSmb: { he: 'SMB לשיקוע', ru: 'SMB на осаждение' },
  rBeaker: { he: 'כוס מומלצת להמסה', ru: 'Стакан для растворения' },
  g: { he: 'גרם', ru: 'г' },
  ml: { he: 'מ"ל', ru: 'мл' },
  L: { he: 'ליטר', ru: 'л' },
  directWarn: {
    he: '⚠ ב-14K/18K צהוב בלי אינקוורטציה, ההמסה עלולה להיעצר בגלל הכסף. ודאו בגיליון הליגה שיש פחות מ-8% כסף.',
    ru: '⚠ Для жёлтого 585/750 без квартования растворение может остановиться из-за серебра. Проверьте по паспорту лигатуры, что серебра меньше 8%.',
  },
  step: { he: 'שלב', ru: 'Шаг' },
  goal: { he: 'המטרה', ru: 'Цель' },
  see: { he: '👀 מה אמורים לראות', ru: '👀 Что должно быть видно' },
  tip: { he: '💡 טיפ', ru: '💡 Совет' },
  done: { he: 'השלב הושלם', ru: 'Шаг выполнен' },
  videos: { he: '🎬 סרטוני הסבר', ru: '🎬 Видео-объяснения' },
  progress: { he: '{d} מתוך {t} שלבים', ru: '{d} из {t} шагов' },
  resetBatch: { he: 'אצווה חדשה (איפוס סימונים)', ru: 'Новая партия (сбросить отметки)' },
  resetQ: { he: 'לאפס את סימוני השלבים לאצווה חדשה?', ru: 'Сбросить отметки шагов для новой партии?' },
  optStep: { he: 'לפי הצורך', ru: 'по необходимости' },

  troubleTitle: { he: '🔧 תקלות נפוצות ופתרונות', ru: '🔧 Частые проблемы и решения' },
  problem: { he: 'בעיה', ru: 'Проблема' },
  fix: { he: 'מה עושים', ru: 'Что делать' },

  emTitle: { he: '🚨 חירום ועזרה ראשונה', ru: '🚨 Авария и первая помощь' },
  storageTitle: { he: '📦 אחסון בטוח', ru: '📦 Безопасное хранение' },
  legalTitle: { he: '📋 רגולציה (ישראל)', ru: '📋 Требования (Израиль)' },

  logTitle: { he: '📒 יומן זיקוק', ru: '📒 Журнал аффинажа' },
  logLead: { he: 'מדפיסים ומחזיקים ליד העמדה. שורה לכל אצווה.', ru: 'Распечатайте и держите у рабочего места. Одна строка – одна партия.' },
  bPrint: { he: '🖨️ הדפסה', ru: '🖨️ Печать' },
  logCols: {
    he: ['תאריך', 'מבצע', 'קראט', 'משקל כניסה (ג\')', 'זהב משוער (ג\')', 'אינקוורטציה?', 'HCl / HNO₃ (מ"ל)', 'SMB (ג\')', 'משקל מטיל (ג\')', 'תשואה %', 'הערות'],
    ru: ['Дата', 'Исполнитель', 'Проба', 'Вес на входе (г)', 'Золото, оценка (г)', 'Квартование?', 'HCl / HNO₃ (мл)', 'SMB (г)', 'Вес слитка (г)', 'Выход %', 'Примечания'],
  },

  refsTitle: { he: '📚 מקורות וקריאה נוספת', ru: '📚 Источники и литература' },
  allVideos: { he: '🎬 כל הסרטונים', ru: '🎬 Все видео' },
  subNote: {
    he: 'רוב הסרטונים באנגלית. ב-YouTube אפשר להפעיל כתוביות בעברית: ⚙️ ← כתוביות ← תרגום אוטומטי ← עברית.',
    ru: 'Видео на русском отмечены «RU». Для английских: ⚙️ → Субтитры → Перевести → Русский.',
  },
  disclaimer: {
    he: 'המדריך הוא כלי עזר פנימי למפעל. הוא אינו מחליף הדרכת בטיחות מקצועית, גיליונות בטיחות (SDS) של היצרן, ודרישות החוק והיתרי המשרד להגנת הסביבה.',
    ru: 'Это внутреннее вспомогательное руководство фабрики. Оно не заменяет профессиональный инструктаж по безопасности, паспорта безопасности (SDS) производителя и требования закона и разрешений Министерства охраны окружающей среды.',
  },
  updated: { he: 'עודכן:', ru: 'Обновлено:' },
};

const RULES = [
  { he: '<b>רק במנדף כימי יונק</b>, עם פליטה החוצה. אף פעם לא בחדר פתוח.', ru: '<b>Только в работающей вытяжке</b> с выбросом наружу. Никогда в открытом помещении.' },
  { he: '<b>מיגון מלא תמיד:</b> משקפיים אטומים + מגן פנים, כפפות ניאופרן, סינר PVC, נעליים סגורות.', ru: '<b>Полная защита всегда:</b> закрытые очки + щиток, неопреновые перчатки, фартук ПВХ, закрытая обувь.' },
  { he: '<b>חומצה לתוך מים</b> – לעולם לא מים לתוך חומצה.', ru: '<b>Кислоту в воду</b> – никогда воду в кислоту.' },
  { he: '<b>לא מאחסנים מי מלך</b> ולא סוגרים כלי עם תגובה פעילה – הוא עלול להתפוצץ.', ru: '<b>Царскую водку не хранят</b> и не закрывают ёмкость с идущей реакцией – может разорвать.' },
  { he: '<b>אין אמוניה ואין בסיס בתמיסות זהב</b> – נוצר זהב מתפוצץ.', ru: '<b>Никакого аммиака и щелочей в растворах золота</b> – образуется гремучее золото.' },
  { he: '<b>SMB וחומצות בנפרד</b> – יחד הם משחררים גז SO₂ רעיל (חוץ משלב השיקוע, במנדף).', ru: '<b>SMB отдельно от кислот</b> – вместе выделяют ядовитый SO₂ (кроме шага осаждения, в вытяжке).' },
  { he: '<b>שום נוזל לא לביוב.</b> הכול לסטוק פוט ולפסולת מסוכנת.', ru: '<b>Ни одной жидкости в канализацию.</b> Всё в «сток-пот» и опасные отходы.' },
  { he: '<b>לא עובדים לבד.</b> שאפתם אדים חומים? לרופא – גם אם מרגישים טוב.', ru: '<b>Не работаем в одиночку.</b> Вдохнули бурые пары? К врачу – даже при хорошем самочувствии.' },
];

const READY = [
  { id: 'hood', he: 'מנדף כימי עמיד חומצות עם פליטה החוצה מותקן ונבדק', ru: 'Установлен и проверен кислотостойкий вытяжной шкаф с выбросом наружу' },
  { id: 'permit', he: 'נבדק מול המשרד להגנת הסביבה / יועץ בטיחות אם נדרש היתר רעלים לכמויות', ru: 'Проверено с Минприроды / консультантом по безопасности, нужно ли разрешение на эти количества' },
  { id: 'store', he: 'מקום אחסון לחומצות: מגשים, מאוורר, רחוק מחום וממזון', ru: 'Место хранения кислот: поддоны, проветривание, вдали от тепла и еды' },
  { id: 'sds', he: 'קלסר גיליונות בטיחות (SDS) לכל כימיקל – לבקש מהספק', ru: 'Папка паспортов безопасности (SDS) на каждый химикат – запросить у поставщика' },
  { id: 'eyewash', he: 'עמדת שטיפת עיניים + סודה לשתייה + ערכת שפך ליד העמדה', ru: 'Фонтанчик для глаз + сода + набор для разливов у рабочего места' },
  { id: 'waste', he: 'סוכם עם מוביל פסולת מסוכנת מורשה', ru: 'Договор с лицензированным перевозчиком опасных отходов' },
  { id: 'train', he: 'העובדים צפו בסרטונים, קראו את המדריך ותרגלו "יבש"', ru: 'Работники посмотрели видео, прочитали инструкцию и потренировались «всухую»' },
];

const STORAGE = [
  { he: 'כל חומצה באריזה המקורית, בתוך מגש פלסטיק. <b>חנקתית במגש נפרד</b> – רחוק מאלכוהול, ממסים, נייר ועץ (מחמצן!).', ru: 'Каждая кислота в оригинальной таре, в пластиковом поддоне. <b>Азотная – в отдельном поддоне</b>, подальше от спирта, растворителей, бумаги и дерева (окислитель!).' },
  { he: 'SMB, סולפמית וסטנוס – יבשים וסגורים היטב, <b>רחוק מהחומצות</b>.', ru: 'SMB, сульфаминовая и хлорид олова – сухо и плотно закрыто, <b>вдали от кислот</b>.' },
  { he: 'סודה קאוסטית (NaOH) רחוק מחומצות.', ru: 'Каустическая сода (NaOH) – вдали от кислот.' },
  { he: 'כל כלי מסומן: תוכן + תאריך. גם דליי הפסולת.', ru: 'Каждая ёмкость подписана: содержимое + дата. Вёдра с отходами тоже.' },
  { he: 'מזמינים כמויות קטנות יחסית – פחות במלאי = פחות סיכון ופחות רגולציה.', ru: 'Заказываем относительно небольшие количества – меньше на складе = меньше риска и требований.' },
];

const LEGAL = [
  { he: 'חוק החומרים המסוכנים: מעל כמויות סף נדרש <b>היתר רעלים</b> מהמשרד להגנת הסביבה. הספק עשוי לבקש את מספר ההיתר. <a href="https://www.gov.il/he/pages/toxins_permit" target="_blank" rel="noopener">מידע ב-gov.il</a>.', ru: 'Закон об опасных веществах: выше пороговых количеств нужно <b>разрешение на ядовитые вещества</b> от Минприроды. Поставщик может спросить его номер. <a href="https://www.gov.il/he/pages/toxins_permit" target="_blank" rel="noopener">Информация на gov.il</a> (иврит).' },
  { he: 'אסור להזרים לביוב שפכים עם מתכות כבדות או חומציים. פינוי רק דרך מוביל מורשה.', ru: 'Запрещено сливать в канализацию кислые стоки и стоки с тяжёлыми металлами. Вывоз – только лицензированным перевозчиком.' },
  { he: 'לוודא שתנאי רישיון העסק של המפעל מכסים עבודה עם חומרים מסוכנים.', ru: 'Проверить, что условия лицензии предприятия покрывают работу с опасными веществами.' },
];

/* ================= State ================= */
const KEY = 'lahat-refine-v1';
const state = loadState();
function loadState() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { s = {}; }
  return Object.assign({
    lang: null, batches: 5, inq: true, include: {}, qty: {}, received: {}, done: {}, ready: {},
    contact: { company: 'להט תכשיטנים' }, calc: { W: 171, K: 14, path: 'inq' },
  }, s);
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } }

let L = 'he';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const t = (o) => (o == null ? '' : typeof o === 'string' ? o : (o[L] != null ? o[L] : o.he));
const u = (k) => t(UI[k]);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n).toLocaleString(L === 'ru' ? 'ru-RU' : 'he-IL', { maximumFractionDigits: 1 });
const roundTo = (n, s) => Math.round(n / s) * s;
const ceilTo = (n, s) => Math.max(s, Math.ceil(n / s - 1e-9) * s);

/* ================= Calculator ================= */
const PURITY = { 9: 0.375, 10: 0.417, 14: 0.585, 18: 0.75, 21: 0.875, 22: 0.916 };
function calc() {
  const W = Math.max(0, Number(state.calc.W) || 0);
  const K = Number(state.calc.K) || 14;
  const inq = state.calc.path === 'inq';
  const Au = W * (PURITY[K] || 0.585);
  const base = W - Au;
  const add = inq ? Math.max(0, 4 * Au - W) : 0;
  const inqTotal = W + add;
  const partNitric = inq ? roundTo(2.5 * (inqTotal - Au), 10) : 0;
  const hcl = roundTo(4.5 * Au + (inq ? 0 : 3 * base), 10);
  const hno3 = roundTo(1.0 * Au + (inq ? 0 : 1.2 * base), 5);
  const portion = Math.max(5, roundTo(hno3 / 5, 5));
  const arVol = hcl + hno3;
  const sizes = [1000, 2000, 3000, 5000, 10000];
  const arBeaker = sizes.find((s) => s >= arVol * 3) || 10000;
  const smbHigh = Math.round(1.5 * Au);
  return {
    W: fmt(W), K, Au: fmt(Math.round(Au)), base: fmt(Math.round(base)), add: fmt(Math.round(add)),
    inqTotal: fmt(Math.round(inqTotal)), partNitric: fmt(partNitric), partWater: fmt(partNitric),
    hcl: fmt(hcl), hno3: fmt(hno3), portion: fmt(portion),
    dilLow: fmt(roundTo(arVol, 50)), dilHigh: fmt(roundTo(arVol * 2, 50)),
    sulLow: fmt(Math.max(5, Math.round(0.1 * Au))), sulHigh: fmt(Math.max(10, Math.round(0.2 * Au))),
    smbLow: fmt(Math.round(Au)), smbHigh: fmt(smbHigh), smbWater: fmt(Math.max(50, roundTo(3 * smbHigh, 50))),
    wash: fmt(Math.max(20, roundTo(Au, 10))), hcl2: fmt(roundTo(4.5 * Au, 10)), hno32: fmt(roundTo(Au, 5)),
    arBeaker: fmt(arBeaker / 1000), inq, raw: { Au, W, K },
  };
}
const fill = (html, v) => html.replace(/\{\{(\w+)\}\}/g, (m, k) => (v[k] != null ? `<b class="v">${v[k]}</b>` : m));

/* ================= Renderers ================= */
function ghsIcons(list) {
  return list.map((g) => `<img class="ghs" src="img/ghs/${g}.svg" alt="${esc(t(GHS[g]))}" title="${esc(t(GHS[g]))}" width="34" height="34">`).join('');
}

function videoCards(ids) {
  const sorted = L === 'ru' ? [...ids].sort((a, b) => (VIDEOS[b].lang === 'ru') - (VIDEOS[a].lang === 'ru')) : ids;
  return sorted.map((id) => {
    const v = VIDEOS[id];
    return `<a class="vid" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">
      <span class="thumb"><img loading="lazy" src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" width="320" height="180"><span class="play">▶</span><span class="vlang ${v.lang}">${v.lang.toUpperCase()}</span></span>
      <span class="vt" dir="auto">${esc(v.t)}</span><span class="vch">${esc(v.ch)}</span></a>`;
  }).join('');
}

function renderStatic() {
  $$('[data-i]').forEach((el) => { el.innerHTML = u(el.dataset.i); });
  document.title = L === 'ru' ? 'Аффинаж золота – Лахат' : 'זיקוק זהב – להט תכשיטנים';
  $('#sup-addr').textContent = `${t(SUPPLIER.address)} · ${t(SUPPLIER.hours)}`;
  $('#sub-note').textContent = u('subNote');

  // flow
  $('#flow').innerHTML = STEPS.map((s, i) => `<li><a href="#${s.id}"><span class="fi">${s.icon}</span><span class="fn">${i}</span><span class="ft">${esc(t(s.short))}</span></a></li>`).join('');
  $('#rules').innerHTML = RULES.map((r) => `<li>${t(r)}</li>`).join('');
  $('#ready').innerHTML = READY.map((r) => `<li><label class="chk"><input type="checkbox" data-ready="${r.id}" ${state.ready[r.id] ? 'checked' : ''}> <span>${esc(t(r))}</span></label></li>`).join('');
  $('#overview-videos').innerHTML = videoCards(['9NzAdQZcJv0', '37Kn-kIsVu8', 'uxAwwJV1elo', 'UQ0madg0cg0']);

  // trouble / emergency / storage / legal / refs / log
  $('#trouble-list').innerHTML = TROUBLE.map((x) => `<div class="tr"><div class="tp"><span class="lbl">${u('problem')}</span>${esc(t(x.p))}</div><div class="tf"><span class="lbl">${u('fix')}</span>${esc(t(x.f))}</div></div>`).join('');
  $('#phones').innerHTML = PHONES.map((p) => `<a class="phone" href="tel:${p.n.replace(/-/g, '')}"><b dir="ltr">${p.n}</b><span>${esc(t(p.t))}</span></a>`).join('');
  $('#em-grid').innerHTML = EMERGENCY.map((e) => `<div class="card em-card"><div class="em-i">${e.icon}</div><h3>${esc(t(e.t))}</h3><p>${t(e.d)}</p></div>`).join('');
  $('#storage').innerHTML = STORAGE.map((x) => `<li>${t(x)}</li>`).join('');
  $('#legal').innerHTML = LEGAL.map((x) => `<li>${t(x)}</li>`).join('');
  $('#refs-list').innerHTML = REFS.map((r) => `<li><a href="${r.u}" target="_blank" rel="noopener" dir="auto">${esc(r.t)}</a><span class="muted">${esc(t(r.d))}</span></li>`).join('');
  $('#all-videos').innerHTML = videoCards(Object.keys(VIDEOS));
  const cols = UI.logCols[L];
  const emptyRow = '<tr>' + cols.map(() => '<td></td>').join('') + '</tr>';
  $('#logt').innerHTML = `<thead><tr>${cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${Array(12).fill(emptyRow).join('')}</tbody>`;
}

/* ----- Buy ----- */
function chemQty(c) {
  if (state.qty[c.id] != null && state.qty[c.id] !== '') return Number(state.qty[c.id]);
  return Math.round(ceilTo(c.qty(state.batches, state.inq), c.step) * 10) / 10;
}
function eqQty(e) { return state.qty[e.id] != null && state.qty[e.id] !== '' ? Number(state.qty[e.id]) : e.qty; }
function isIncluded(item) {
  if (state.include[item.id] != null) return state.include[item.id];
  return !item.optional;
}

function renderBuy() {
  $('#batches').value = state.batches;
  $('#inq').checked = !!state.inq;

  $('#chem-grid').innerHTML = CHEMICALS.map((c) => {
    const visual = c.img
      ? `<img class="pimg" src="${c.img}" alt="" loading="lazy">`
      : `<div class="label-card"><div class="lf">${c.formula}</div><div class="lc">${esc(c.conc)}</div><div class="lg">${ghsIcons(c.ghs)}</div></div>`;
    return `<article class="item ${isIncluded(c) ? '' : 'off'} ${state.received[c.id] ? 'got' : ''}" data-id="${c.id}">
      <div class="vis">${visual}${c.optional ? `<span class="badge">${u('optional')}</span>` : ''}</div>
      <div class="body">
        <h3>${esc(t(c.name))}</h3>
        ${c.img && c.ghs.length ? `<div class="lg inline">${ghsIcons(c.ghs)}</div>` : ''}
        <p class="why">${esc(t(c.why))}</p>
        <dl class="spec">
          <div><dt>${u('cas')}</dt><dd dir="ltr">${c.cas}</dd></div>
          <div><dt>${u('grade')}</dt><dd>${esc(L === 'ru' ? c.gradeRu : c.grade)}</dd></div>
          <div><dt>${u('pack')}</dt><dd>${esc(t(c.pack))}</dd></div>
        </dl>
        <div class="row">
          <label class="qty">${u('qty')} <input type="number" min="0" step="${c.step}" data-qty="${c.id}" value="${chemQty(c)}"> ${esc(t(c.unit))}</label>
        </div>
        <div class="row checks2">
          <label class="chk"><input type="checkbox" data-inc="${c.id}" ${isIncluded(c) ? 'checked' : ''}> ${u('include')}</label>
          <label class="chk"><input type="checkbox" data-rec="${c.id}" ${state.received[c.id] ? 'checked' : ''}> ${u('received')}</label>
        </div>
        ${c.link ? `<a class="link" href="${c.link}" target="_blank" rel="noopener">${u('shop')}</a>` : ''}
      </div></article>`;
  }).join('');

  $('#chem-alt').innerHTML = `<img src="${CHEM_ALT.img}" alt="" loading="lazy"><div><div class="tag">${u('altTitle')}</div><b>${esc(t(CHEM_ALT.name))}</b><p class="muted">${esc(t(CHEM_ALT.why))}</p><span class="skuchip" data-copy="${CHEM_ALT.sku}">${u('sku')} ${CHEM_ALT.sku}</span> <a class="link" href="${CHEM_ALT.link}" target="_blank" rel="noopener">${u('shop')}</a></div>`;

  $('#equip').innerHTML = EQUIP_GROUPS.map((g) => `
    <h2 class="grp"><span>${g.icon}</span> <span>${esc(t(g.title))}</span></h2>
    <div class="grid">${EQUIPMENT.filter((e) => e.g === g.id).map((e) => `
      <article class="item ${isIncluded(e) ? '' : 'off'} ${state.received[e.id] ? 'got' : ''}" data-id="${e.id}">
        <div class="vis photo"><img class="pimg" src="img/products/${e.img}" alt="" loading="lazy"></div>
        <div class="body">
          <h3>${esc(t(e.name))}</h3>
          <p class="why">${esc(t(e.why))}</p>
          <p class="cat" lang="he" dir="rtl" title="${u('catName')}">${esc(e.cat)}</p>
          <div class="row">
            <span class="skuchip" data-copy="${e.sku}" title="copy">${u('sku')} <b dir="ltr">${e.sku}</b></span>
            <label class="qty">${u('qty')} <input type="number" min="0" step="1" data-qty="${e.id}" value="${eqQty(e)}"></label>
          </div>
          <div class="row checks2">
            <label class="chk"><input type="checkbox" data-inc="${e.id}" ${isIncluded(e) ? 'checked' : ''}> ${u('include')}</label>
            <label class="chk"><input type="checkbox" data-rec="${e.id}" ${state.received[e.id] ? 'checked' : ''}> ${u('received')}</label>
          </div>
          <a class="link" href="https://www.cs-chemicals.co.il/${e.page}" target="_blank" rel="noopener">${u('shop')}</a>
        </div></article>`).join('')}</div>`).join('');

  $('#other-grid').innerHTML = OTHER_ITEMS.map((o) => `
    <article class="item other ${o.critical ? 'crit' : ''}">
      <div class="vis emoji">${o.icon}${o.critical ? `<span class="badge red">${u('critical')}</span>` : ''}</div>
      <div class="body"><h3>${esc(t(o.name))}</h3><p class="why">${esc(t(o.why))}</p>
      <p class="muted small"><b>${u('where')}:</b> ${esc(t(o.where))}</p>
      ${o.id === 'hood' ? `<a class="link warnlink" href="https://www.cs-chemicals.co.il/page_35738" target="_blank" rel="noopener">${L === 'ru' ? '⚠ Этот переносной шкаф НЕ подходит →' : '⚠ המנדף הנייד הזה לא מתאים ←'}</a>` : ''}
      </div></article>`).join('');

  renderContact();
  updateMessage();
}

function renderContact() {
  const c = state.contact;
  [['name', 'f-name'], ['company', 'f-company'], ['phone', 'f-phone'], ['email', 'f-email'], ['address', 'f-address'], ['permit', 'f-permit']]
    .forEach(([k, id]) => { $('#' + id).value = c[k] || ''; });
}

function selected() {
  const chems = CHEMICALS.filter((c) => isIncluded(c) && chemQty(c) > 0);
  const eq = EQUIPMENT.filter((e) => isIncluded(e) && eqQty(e) > 0);
  return { chems, eq };
}

function buildMessage() {
  const { chems, eq } = selected();
  const c = state.contact;
  const company = c.company || 'להט תכשיטנים';
  const lines = [];
  lines.push('שלום רב,');
  lines.push(`אני פונה בשם ${company}. נבקש הצעת מחיר וזמן אספקה עבור הפריטים הבאים:`);
  if (chems.length) {
    lines.push('', 'א. כימיקלים');
    chems.forEach((x, i) => {
      lines.push(`${i + 1}. ${x.orderName} | CAS ${x.cas} | דרגה: ${x.grade} | כמות: ${chemQty(x)} ${x.unitHe} | אריזה: ${x.packHe}`);
    });
  }
  const lab = eq.filter((e) => e.g !== 'ppe');
  const ppe = eq.filter((e) => e.g === 'ppe');
  const eqLine = (e, i) => {
    let s = `${i + 1}. מק"ט ${e.sku} – ${e.cat} – כמות: ${eqQty(e)}`;
    if (e.extraSku) s += `\n   + מק"ט ${e.extraSku} – ${e.extraCat} – כמות: ${e.extraQty}`;
    return s;
  };
  if (lab.length) { lines.push('', `${chems.length ? 'ב' : 'א'}. ציוד מעבדה (לפי מק"ט באתר)`); lab.forEach((e, i) => lines.push(eqLine(e, i))); }
  if (ppe.length) {
    const letter = 'אבג'[(chems.length ? 1 : 0) + (lab.length ? 1 : 0)];
    lines.push('', `${letter}. ציוד מגן ובטיחות (לפי מק"ט באתר)`); ppe.forEach((e, i) => lines.push(eqLine(e, i)));
  }
  lines.push('');
  if (chems.length) lines.push('נבקש לצרף גיליונות בטיחות (SDS) לכל הכימיקלים.');
  if (ppe.some((e) => e.id === 'spill')) lines.push('לגבי ערכת השפך – נבקש לוודא שהיא מתאימה לחומצות (הידרוכלורית וחנקתית).');
  if (c.permit) lines.push(`מספר היתר רעלים: ${c.permit}`);
  else if (chems.length) lines.push('נשמח לדעת אם נדרש מאיתנו היתר רעלים או מסמך כלשהו עבור הכמויות האלה.');
  lines.push('', 'פרטי המזמין:');
  lines.push(`שם: ${c.name || ''}`);
  lines.push(`חברה: ${company}`);
  lines.push(`טלפון: ${c.phone || ''}`);
  lines.push(`דוא"ל: ${c.email || ''}`);
  lines.push(`כתובת למשלוח: ${c.address || ''}`);
  lines.push('', 'תודה רבה,', c.name || company);
  return lines.join('\n');
}

function buildQuoteFile() {
  const { chems } = selected();
  const c = state.contact;
  const out = ['בקשה להצעת מחיר לכימיקלים – ' + (c.company || 'להט תכשיטנים'), ''];
  chems.forEach((x, i) => {
    out.push(`מוצר #${i + 1}`);
    out.push(`שם חומר: ${x.orderName}`);
    out.push(`CAS: ${x.cas}`);
    out.push(`כמות: ${chemQty(x)} ${x.unitHe}`);
    out.push(`גודל אריזה: ${x.packHe}`);
    out.push(`דרגת ניקיון: ${x.grade}`);
    out.push('');
  });
  out.push('נבקש לצרף גיליונות בטיחות (SDS).');
  out.push('', `שם: ${c.name || ''} | טלפון: ${c.phone || ''} | דוא"ל: ${c.email || ''}`);
  return out.join('\r\n');
}

function updateMessage() {
  const msg = buildMessage();
  $('#msg').value = msg;
  const { chems, eq } = selected();
  const all = [...CHEMICALS, ...EQUIPMENT].filter(isIncluded);
  const rec = all.filter((x) => state.received[x.id]).length;
  $('#order-sum').innerHTML = `<span>${u('sumLine').replace('{c}', chems.length).replace('{e}', eq.length)}</span><span class="pill">${u('arrived').replace('{r}', rec).replace('{t}', all.length)}</span>`;
  const subj = 'בקשה להצעת מחיר – כימיקלים וציוד מעבדה – ' + (state.contact.company || 'להט תכשיטנים');
  $('#b-mail').href = `mailto:${SUPPLIER.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(msg)}`;
  $('#b-wa').href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
}

/* ----- Process ----- */
function renderCalc() {
  $('#c-w').value = state.calc.W;
  $('#c-k').value = String(state.calc.K);
  $$('input[name=path]').forEach((r) => { r.checked = r.value === state.calc.path; });
  const v = calc();
  const row = (k, val, unit) => `<div class="res"><span>${u(k)}</span><b>${val}</b> <small>${unit}</small></div>`;
  let h = row('rGold', v.Au, u('g'));
  if (v.inq) h += row('rAdd', v.add, u('g')) + row('rPart', v.partNitric, u('ml'));
  h += row('rHcl', v.hcl, u('ml')) + row('rHno3', v.hno3, u('ml')) + row('rSmb', `${v.smbLow}–${v.smbHigh}`, u('g')) + row('rBeaker', v.arBeaker, u('L'));
  if (!v.inq && (state.calc.K === 14 || state.calc.K === 18 || state.calc.K === '14' || state.calc.K === '18')) h += `<div class="warn small">${u('directWarn')}</div>`;
  $('#calc-res').innerHTML = h;
  renderSteps(v);
}

function renderSteps(v) {
  $('#steps').innerHTML = STEPS.map((s, i) => `
    <article class="step ${state.done[s.id] ? 'done' : ''}" id="${s.id}">
      <header class="sh">
        <span class="sn">${i}</span>
        <div class="st"><h2>${s.icon} ${esc(t(s.title))}</h2>
          <div class="meta"><span>⏱ ${esc(t(s.time))}</span>${s.optional ? `<span class="badge">${u('optStep')}</span>` : ''}</div></div>
      </header>
      <p class="goal"><b>${u('goal')}:</b> ${esc(t(s.goal))}</p>
      <div class="sb">${fill(t(s.body), v)}</div>
      ${s.see ? `<div class="see"><b>${u('see')}</b><ul>${s.see.map((c) => `<li><i style="background:${c.c}"></i>${esc(t(c))}</li>`).join('')}</ul></div>` : ''}
      ${(s.warn || []).map((w) => `<div class="warn">⚠️ ${esc(t(w))}</div>`).join('')}
      ${s.tip ? `<div class="tipbox"><b>${u('tip')}:</b> ${esc(t(s.tip))}</div>` : ''}
      ${s.videos.length ? `<details class="vd" ${s.videos.length ? '' : ''}><summary>${u('videos')} (${s.videos.length})</summary><div class="vids">${videoCards(s.videos)}</div></details>` : ''}
      <label class="chk done-chk"><input type="checkbox" data-done="${s.id}" ${state.done[s.id] ? 'checked' : ''}> <b>${u('done')}</b></label>
    </article>`).join('');
  updateProgress();
}

function updateProgress() {
  const d = STEPS.filter((s) => state.done[s.id]).length;
  $('#prog-bar').style.width = `${(d / STEPS.length) * 100}%`;
  $('#prog-txt').textContent = u('progress').replace('{d}', d).replace('{t}', STEPS.length);
  $$('#flow li').forEach((li, i) => li.classList.toggle('done', !!state.done[STEPS[i].id]));
}

/* ================= Language ================= */
function setLang(l) {
  L = l === 'ru' ? 'ru' : 'he';
  state.lang = L; save();
  document.documentElement.lang = L;
  document.documentElement.dir = L === 'he' ? 'rtl' : 'ltr';
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === L)));
  renderStatic(); renderBuy(); renderCalc();
  const url = new URL(location.href); url.searchParams.set('lang', L);
  history.replaceState(null, '', url.pathname + url.search + location.hash);
}

/* ================= Events ================= */
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800);
}
async function copyText(txt) {
  try { await navigator.clipboard.writeText(txt); return true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
    ta.remove(); return ok;
  }
}

function bind() {
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.ready) { state.ready[el.dataset.ready] = el.checked; save(); return; }
    if (el.dataset.inc) { state.include[el.dataset.inc] = el.checked; el.closest('.item').classList.toggle('off', !el.checked); save(); updateMessage(); return; }
    if (el.dataset.rec) { state.received[el.dataset.rec] = el.checked; el.closest('.item').classList.toggle('got', el.checked); save(); updateMessage(); return; }
    if (el.dataset.done) { state.done[el.dataset.done] = el.checked; el.closest('.step').classList.toggle('done', el.checked); save(); updateProgress(); return; }
    if (el.id === 'inq') { state.inq = el.checked; delete state.qty.hno3; save(); renderBuy(); return; }
    if (el.name === 'path') { state.calc.path = el.value; save(); renderCalc(); return; }
    if (el.id === 'c-k') { state.calc.K = Number(el.value); save(); renderCalc(); }
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.qty) { state.qty[el.dataset.qty] = el.value; save(); updateMessage(); return; }
    if (el.id === 'batches') {
      const n = Math.min(50, Math.max(1, parseInt(el.value, 10) || 1));
      state.batches = n; CHEMICALS.forEach((c) => delete state.qty[c.id]); save();
      CHEMICALS.forEach((c) => { const q = $(`input[data-qty="${c.id}"]`); if (q) q.value = chemQty(c); });
      updateMessage(); return;
    }
    if (el.id === 'c-w') { state.calc.W = el.value; save(); clearTimeout(bind.t); bind.t = setTimeout(renderCalc, 250); return; }
    const map = { 'f-name': 'name', 'f-company': 'company', 'f-phone': 'phone', 'f-email': 'email', 'f-address': 'address', 'f-permit': 'permit' };
    if (map[el.id]) { state.contact[map[el.id]] = el.value; save(); updateMessage(); }
  });

  document.addEventListener('click', async (e) => {
    const chip = e.target.closest('[data-copy]');
    if (chip) { if (await copyText(chip.dataset.copy)) toast(`${u('copySku')}: ${chip.dataset.copy}`); }
  });

  $('#b-copy').addEventListener('click', async () => { if (await copyText($('#msg').value)) toast(u('copied')); });
  // Long Hebrew mailto bodies get truncated by some mail clients – copy as a backup before opening.
  $('#b-mail').addEventListener('click', () => { copyText($('#msg').value).then((ok) => { if (ok) toast(u('copied')); }); });
  $('#b-file').addEventListener('click', () => {
    const blob = new Blob(['﻿' + buildQuoteFile()], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'lahat-chemicals-quote.txt'; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });
  $('#b-reset').addEventListener('click', () => {
    if (window.confirm(u('resetQ'))) { state.done = {}; save(); renderCalc(); }
  });

  // active nav link
  const links = $$('.nav a');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id)); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section').forEach((s) => io.observe(s));
}

/* ================= Init ================= */
(function init() {
  const qp = new URLSearchParams(location.search).get('lang');
  const nav = (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'he';
  bind();
  setLang(qp || state.lang || nav);
})();
