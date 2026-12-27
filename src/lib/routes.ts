/* Content of the public page. Route names are the official programme names; conditions change, so every country links to its own authority. */
type Both = { fa: string; en: string };
export type Goal = 'study' | 'work' | 'family' | 'protection';
export interface Place extends Both { code: string; office: string; url: string; routes: Record<Goal, Both> }

export const GOALS: Record<Goal, Both> = {
  study: { fa: 'تحصیل', en: 'Study' }, work: { fa: 'کار', en: 'Work' }, family: { fa: 'پیوستن به خانواده', en: 'Join family' }, protection: { fa: 'حمایت بین‌المللی', en: 'International protection' },
};

const r = (faText: string, en: string): Both => ({ fa: faText, en });

export const PLACES: Place[] = [
  { code: 'DE', fa: 'آلمان', en: 'Germany', office: 'BAMF / Auswärtiges Amt', url: 'https://www.make-it-in-germany.com/en/visa-residence', routes: { study: r('ویزای ملی تحصیل', 'National visa for studies'), work: r('کارت آبی اتحادیه اروپا یا کارت فرصت (Chancenkarte)', 'EU Blue Card or Opportunity Card (Chancenkarte)'), family: r('الحاق خانواده (Familiennachzug)', 'Family reunification (Familiennachzug)'), protection: r('درخواست پناهندگی نزد BAMF، داخل آلمان', 'Asylum application to BAMF, inside Germany') } },
  { code: 'CA', fa: 'کانادا', en: 'Canada', office: 'IRCC', url: 'https://www.canada.ca/en/services/immigration-citizenship.html', routes: { study: r('مجوز تحصیل (Study permit)', 'Study permit'), work: r('اکسپرس اینتری یا مجوز کار', 'Express Entry or work permit'), family: r('اسپانسرشیپ خانواده', 'Family sponsorship'), protection: r('درخواست حمایت پناهندگی (Refugee claim)', 'Refugee claim') } },
  { code: 'GB', fa: 'بریتانیا', en: 'United Kingdom', office: 'UK Visas and Immigration', url: 'https://www.gov.uk/browse/visas-immigration', routes: { study: r('ویزای دانشجویی (Student visa)', 'Student visa'), work: r('ویزای نیروی ماهر (Skilled Worker)', 'Skilled Worker visa'), family: r('ویزای خانواده (Family visa)', 'Family visa'), protection: r('درخواست پناهندگی، داخل بریتانیا', 'Asylum claim, inside the UK') } },
  { code: 'AU', fa: 'استرالیا', en: 'Australia', office: 'Department of Home Affairs', url: 'https://immi.homeaffairs.gov.au/', routes: { study: r('ویزای دانشجویی، زیرگروه ۵۰۰', 'Student visa, subclass 500'), work: r('ویزای Skills in Demand، زیرگروه ۴۸۲', 'Skills in Demand visa, subclass 482'), family: r('ویزای همسر یا خانواده', 'Partner or family visa'), protection: r('ویزای حفاظت یا برنامه بشردوستانه', 'Protection visa or humanitarian programme') } },
  { code: 'NL', fa: 'هلند', en: 'Netherlands', office: 'IND', url: 'https://ind.nl/en', routes: { study: r('اقامت تحصیلی با درخواست دانشگاه', 'Study residence, filed by the university'), work: r('مهاجر با مهارت بالا (Highly skilled migrant)', 'Highly skilled migrant'), family: r('اقامت برای عضو خانواده', 'Residence for a family member'), protection: r('درخواست پناهندگی نزد IND', 'Asylum application to IND') } },
  { code: 'SE', fa: 'سوئد', en: 'Sweden', office: 'Migrationsverket', url: 'https://www.migrationsverket.se/en.html', routes: { study: r('مجوز اقامت تحصیلی', 'Residence permit for studies'), work: r('مجوز کار', 'Work permit'), family: r('اقامت برای پیوستن به خانواده', 'Residence to join family'), protection: r('درخواست پناهندگی، داخل سوئد', 'Asylum application, inside Sweden') } },
  { code: 'TR', fa: 'ترکیه', en: 'Türkiye', office: 'Göç İdaresi Başkanlığı', url: 'https://en.goc.gov.tr/', routes: { study: r('اقامت دانشجویی', 'Student residence permit'), work: r('مجوز کار با درخواست کارفرما', 'Work permit, filed by the employer'), family: r('اقامت خانوادگی', 'Family residence permit'), protection: r('درخواست حمایت بین‌المللی', 'International protection application') } },
];

type Doc = Both & { id: string; note: Both };
const d = (id: string, faText: string, en: string, nFa: string, nEn: string): Doc => ({ id, fa: faText, en, note: { fa: nFa, en: nEn } });
const passport = d('passport', 'گذرنامه معتبر', 'Valid passport', 'تاریخ پایان را با مدت سفر مقایسه کنید.', 'Compare its end date with your stay.');
const police = d('police', 'گواهی سوءپیشینه', 'Police certificate', 'تاریخ صدور باید تازه باشد؛ بیشتر کشورها ترجمه رسمی می‌خواهند.', 'It should be recent; most countries want an official translation.');
const lang = d('lang', 'مدرک زبان', 'Language certificate', 'نوع آزمون و نمره را کشور یا دانشگاه تعیین می‌کند.', 'The country or school decides the test and score.');

export const DOCS: Record<Goal, Doc[]> = {
  study: [passport, d('offer', 'پذیرش تحصیلی', 'Letter of acceptance', 'از دانشگاه یا مدرسه‌ای که آن کشور به رسمیت می‌شناسد.', 'From a school that country recognises.'), d('grades', 'مدرک و ریزنمرات', 'Degree and transcripts', 'همراه ترجمه رسمی.', 'With an official translation.'), lang, d('money', 'مدارک تمکن مالی', 'Proof of funds', 'مبلغ لازم هر سال عوض می‌شود؛ از سایت رسمی بخوانید.', 'The amount changes every year; check the official site.')],
  work: [passport, d('job', 'پیشنهاد یا قرارداد کار', 'Job offer or contract', 'در برنامه‌های امتیازی ممکن است لازم نباشد.', 'Points-based routes may not need one.'), d('degree', 'مدرک تحصیلی و ارزیابی آن', 'Degree and its assessment', 'بعضی کشورها مدرک را جداگانه ارزیابی می‌کنند.', 'Some countries assess foreign degrees separately.'), d('exp', 'گواهی سابقه کار', 'Proof of experience', 'با شرح وظیفه، تاریخ شروع و پایان.', 'With duties and start and end dates.'), lang, police],
  family: [passport, d('bond', 'سند ازدواج یا تولد', 'Marriage or birth certificate', 'همراه ترجمه رسمی.', 'With an official translation.'), d('host', 'وضعیت اقامت عضو خانواده', "Family member's status", 'اقامت یا تابعیت کسی که به او می‌پیوندید.', 'Residence or citizenship of the person you join.'), d('home', 'درآمد و محل زندگی دعوت‌کننده', "Host's income and housing", 'در بیشتر کشورها بررسی می‌شود.', 'Checked in most countries.'), police],
  protection: [d('id', 'هر مدرک هویتی که دارید', 'Any identity document you have', 'نبود گذرنامه مانع درخواست نیست.', 'Not having a passport does not stop a claim.'), d('story', 'شرح دقیق و درست ماجرا', 'An exact and true account', 'تاریخ‌ها و مکان‌ها را همان‌طور که بوده بنویسید.', 'Write dates and places as they were.'), d('proof', 'مدارک پشتیبان', 'Supporting evidence', 'هر نامه، حکم، عکس یا گزارشی که دارید.', 'Any letter, ruling, photo or report you hold.'), d('address', 'نشانی و راه تماس', 'Address and contact', 'نامه‌های اداره به همین نشانی می‌رسد.', 'The authority writes to this address.')],
};

type Pair = [string, string];
interface PageText {
  brand: string; full: string; navLabel: string; nav: Pair[]; login: string; panel: string; dark: string; light: string; title: string; lead: string;
  pass: Record<'goal' | 'to' | 'from' | 'here' | 'route' | 'office' | 'official' | 'of' | 'docsReady' | 'ready' | 'missing', string>;
  docsTitle: string; docsNote: string; copy: string; copied: string; call: string; servicesTitle: string; services: Pair[]; stepsTitle: string; steps: Pair[]; noTitle: string; no: string[]; faqTitle: string; faq: Pair[]; contactTitle: string; contactText: string; legal: string;
}

export const TEXT: Record<'fa' | 'en', PageText> = {
  fa: {
    brand: 'سودای پرواز', full: 'موسسه مهاجرتی سودای پرواز', navLabel: 'بخش‌های صفحه',
    nav: [['#route', 'مسیر من'], ['#services', 'خدمات'], ['#process', 'روند کار'], ['#faq', 'پرسش‌ها'], ['#contact', 'تماس']],
    login: 'پنل آزمایشی', panel: 'پنل آزمایشی', dark: 'تاریک', light: 'روشن',
    title: 'پیش از پرواز، مسیرتان را روشن ببینید',
    lead: 'هدف و مقصد را انتخاب کنید. نام مسیر رسمی، اداره مسئول و مدارک لازم را همین‌جا می‌بینید.',
    pass: { goal: 'هدف', to: 'مقصد', from: 'مبدأ', here: 'محل زندگی شما', route: 'مسیر رسمی', office: 'اداره مسئول', official: 'شرایط امروز در سایت رسمی', of: 'از', docsReady: 'مدرک آماده است', ready: 'آماده', missing: 'باقی‌مانده' },
    docsTitle: 'کدام مدرک را دارید؟', docsNote: 'فهرست پایه است و هر کشور ممکن است مدرک دیگری بخواهد. انتخاب‌های شما جایی فرستاده یا ذخیره نمی‌شود.',
    copy: 'کپی خلاصه برای مشاور', copied: 'خلاصه کپی شد', call: 'تماس با مشاور',
    servicesTitle: 'کاری که برای پرونده شما می‌کنیم',
    services: [['بررسی مسیر', 'شرایط شما را با مسیرهای رسمی مقایسه می‌کنیم و می‌گوییم کدام مناسب است و کدام نه.'], ['آماده‌سازی مدارک', 'فهرست مدارک، ترجمه رسمی و ترتیب پرونده را با شما کامل می‌کنیم.'], ['تکمیل فرم و ارسال', 'فرم‌های رسمی را کنار شما پر می‌کنیم و پیش از ارسال دوباره می‌خوانیم.'], ['پیگیری تا پاسخ', 'نامه‌ها و مهلت‌ها را پیگیری می‌کنیم و برای مصاحبه آماده‌تان می‌کنیم.']],
    stepsTitle: 'از گفت‌وگوی اول تا پاسخ اداره',
    steps: [['گفت‌وگو', 'هدف، سابقه و محدودیت‌هایتان را می‌شنویم.'], ['انتخاب مسیر', 'مسیر، هزینه‌های رسمی و زمان تقریبی را مکتوب می‌گیرید.'], ['پرونده', 'مدارک کامل، ترجمه و بازبینی می‌شود.'], ['ارسال و پیگیری', 'پرونده ثبت می‌شود و تا پاسخ کنارتان هستیم.']],
    noTitle: 'سه چیزی که از ما نمی‌شنوید',
    no: ['قول ویزا یا اقامت. تصمیم فقط با اداره مهاجرت آن کشور است.', 'پیشنهاد مدرک یا داستان ساختگی. چنین پرونده‌ای را نمی‌پذیریم.', 'درصد شانس قبولی. هیچ عدد دقیقی برای آن وجود ندارد.'],
    faqTitle: 'پرسش‌های پیش از شروع',
    faq: [['خدمات شما برای چه کسانی است؟', 'مشاوره برای اتباع و شهروندان غیرایرانی است و با همکاری وکلای مهاجرت انجام می‌شود.'], ['چقدر طول می‌کشد؟', 'به کشور، مسیر و زمان ارسال بستگی دارد. زمان بررسی هر مسیر در سایت رسمی همان کشور به‌روز می‌شود.'], ['اگر درخواست رد شود چه؟', 'دلیل رد را با شما می‌خوانیم و می‌گوییم اعتراض، درخواست دوباره یا مسیر دیگر منطقی است یا نه.'], ['اطلاعاتی که در این صفحه انتخاب می‌کنم کجا می‌رود؟', 'هیچ‌جا. انتخاب هدف، مقصد و مدارک فقط در همین صفحه می‌ماند و با بستن آن پاک می‌شود.']],
    contactTitle: 'با مشاور حرف بزنید', contactText: 'خلاصه مسیر را کپی کنید و هنگام تماس بخوانید تا گفت‌وگو زودتر به اصل موضوع برسد.',
    legal: 'خدمات این موسسه مشاوره و آماده‌سازی پرونده برای اتباع غیرایرانی است و تابع قوانین جمهوری اسلامی ایران است. متن این صفحه مشاوره حقوقی نیست.',
  },
  en: {
    brand: 'Soudaye Parvaz', full: 'Soudaye Parvaz Immigration Institute', navLabel: 'Page sections',
    nav: [['#route', 'My route'], ['#services', 'Services'], ['#process', 'How it works'], ['#faq', 'Questions'], ['#contact', 'Contact']],
    login: 'Test panel', panel: 'Test panel', dark: 'Dark', light: 'Light',
    title: 'See your route clearly before you fly',
    lead: 'Choose a goal and a destination. You get the official route, the office in charge and the documents you need.',
    pass: { goal: 'Goal', to: 'Destination', from: 'From', here: 'Where you live', route: 'Official route', office: 'Office in charge', official: "Today's conditions on the official site", of: 'of', docsReady: 'documents ready', ready: 'Ready', missing: 'Missing' },
    docsTitle: 'Which documents do you have?', docsNote: 'This is a basic list; a country may ask for more. Your choices are not sent or stored anywhere.',
    copy: 'Copy summary for the adviser', copied: 'Summary copied', call: 'Call an adviser',
    servicesTitle: 'What we do for your case',
    services: [['Route review', 'We compare your situation with the official routes and say which fits and which does not.'], ['Document preparation', 'We complete the document list, official translations and file order with you.'], ['Forms and filing', 'We fill in the official forms with you and read them again before filing.'], ['Follow-up to the answer', 'We track letters and deadlines and prepare you for the interview.']],
    stepsTitle: "From the first talk to the office's answer",
    steps: [['Talk', 'We hear your goal, history and limits.'], ['Choose a route', 'You get the route, official fees and rough timing in writing.'], ['Build the file', 'Documents are completed, translated and reviewed.'], ['File and follow', 'The case is filed and we stay with you until the answer.']],
    noTitle: 'Three things you will not hear from us',
    no: ["A promise of a visa. Only that country's immigration office decides.", 'An offer of invented papers or stories. We do not take such cases.', 'A percentage chance of approval. No exact number exists.'],
    faqTitle: 'Before you start',
    faq: [['Who is this service for?', 'Advice is for non-Iranian nationals and is given together with immigration lawyers.'], ['How long does it take?', "It depends on the country, route and filing date. Processing times are kept up to date on that country's official site."], ['What if I am refused?', 'We read the reasons with you and say whether an appeal, a new application or another route makes sense.'], ['Where does what I choose here go?', 'Nowhere. Your goal, destination and documents stay on this page and disappear when you close it.']],
    contactTitle: 'Talk to an adviser', contactText: 'Copy your route summary and read it out on the call, so the talk gets to the point sooner.',
    legal: 'The institute offers advice and case preparation for non-Iranian nationals and follows the laws of the Islamic Republic of Iran. This page is not legal advice.',
  },
};
