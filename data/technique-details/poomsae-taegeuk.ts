import type { TechniqueDetail, TechniqueItem } from "../techniques";

export interface TechniqueContentEntry {
  item: Partial<TechniqueItem>;
  detail: TechniqueDetail;
}

export const POOMSAE_TAEGEUK_CONTENT: Record<string, TechniqueContentEntry> = {
  "taegeuk-il-jang": {
    item: {
      name: "تگوک ایل جانگ",
      korean: "태극 1장",
      latin: "Taegeuk Il Jang",
      belt: "سفید",
      level: "مبتدی",
      uses: ["پومسه", "آزمون ارتقا", "یادگیری نقشه جهت ها"],
      hint: "فرم آغازین تگوک با نماد آسمان و نور؛ دفاع های پایه، مشت میانی و آپ چاگی در نقشه ساده و روشن فرم کنار هم قرار می گیرند.",
    },
    detail: {
      summary:
        "آموزش تگوک ایل جانگ، فرم یک تکواندو و پومسه کمربند سفید، با ۱۸ حرکت پایه انجام می شود. نماد این فرم KEON و معنای آن آسمان و نور و آغاز راه است؛ به همین دلیل اجرا باید روشن، استوار و بدون شتاب باشد. در این فرم آپ سوگی و آپ کوبی سوگی، آره ماکی، مومتونگ آن ماکی، اولگول ماکی، مومتونگ جیروگی و آپ چاگی کنار هم قرار می گیرند تا هنرجو جهت ها، تعادل، همزمانی دست و پا و بازگشت دقیق به نقطه آغاز را یاد بگیرد. جدول حرکت های تگوک ایل جانگ در ادامه به ترتیب آمده و نام هر فن به صفحه آموزش همان فن وصل است.",
      phases: [
        { title: "۱. شناخت نقشه فرم", subtitle: "جهت ها پیش از قدرت", description: "نقشه کلی فرم و چرخش های آن را بدون ضربه محکم راه برو. در هر جهت، اول نگاه و پنجه پا را تنظیم کن و بعد دست را حرکت بده تا از همان آغاز، جهت بدن با جهت فن یکی شود." },
        { title: "۲. ساختن ایستادن ها", subtitle: "آپ سوگی و آپ کوبی خوانا", description: "تفاوت قدم کوتاه آپ سوگی و قدم بلند آپ کوبی را جدا تمرین کن. طول و عرض قدم، خم زانوی جلو در آپ کوبی و صاف ماندن تنه باید پیش از سرعت دیده شود." },
        { title: "۳. وصل کردن دفاع و حمله", subtitle: "دفاع پایین، مشت و آپ چاگی", description: "بخش های کوتاه فرم را به صورت دفاع و پاسخ تمرین کن. آرائه ماکی و دفاع میانی نباید دست را رها کنند و آپ چاگی باید با جمع شدن زانو و فرود کنترل شده به ایستادن بعدی برسد." },
        { title: "۴. اجرای کامل و داوری", subtitle: "ریتم یکدست و بازگشت دقیق", description: "فرم را کامل و بدون مکث اضافی اجرا کن. در داوری پومسه، دقت حرکت های پایه و تعادل در کنار سرعت، قدرت، ریتم و بیان انرژی دیده می شود؛ پس پایان هر فن را تمیز نگه دار و به نقطه آغاز برگرد." },
      ],
      steps: [
        { title: "نقشه را روی زمین ببین", description: "با نوار یا نشانه های سبک روی زمین، مسیر رفت و برگشت و چرخش ها را مشخص کن و چند بار فقط با قدم زدن آن را مرور کن." },
        { title: "هر جهت را جدا یاد بگیر", description: "بخش هر جهت را آهسته اجرا کن و نام ایستادن و فن را بلند بگو تا حافظه بدن با نام فن همراه شود." },
        { title: "دست و پا را همزمان تمام کن", description: "در هر حرکت، فرود پا و رسیدن دست به جای نهایی باید همزمان باشد؛ نه دست زودتر برسد و نه پا بعد از ضربه جا بماند." },
        { title: "آپ چاگی را به فرم وصل کن", description: "ضربه را اول با ارتفاع کم بزن، زانو را جمع کن و مستقیم در ایستادن بعدی فرود بیا؛ پرتاب شدن به جلو نشانه قدرت نیست." },
        { title: "با شمارش مربی اجرا کن", description: "یک بار با شمارش آرام، یک بار با ریتم طبیعی و یک بار مانند آزمون اجرا کن و در هر سه بار نقطه پایان را با نقطه آغاز مقایسه کن." },
      ],
      coachPoints: [
        "نگاه باید پیش از چرخش بدن به جهت تازه برسد.",
        "در آپ کوبی، زانوی جلو خم و پای عقب کشیده است و تنه به جلو نمی افتد.",
        "دست غیرفعال در مشت و دفاع به کنار کمر جمع می شود و آویزان نمی ماند.",
        "آپ چاگی با پنجه پا و بازگشت زانو اجرا می شود، نه با پرتاب کل پا.",
        "قدرت از نشستن درست در ایستادن می آید؛ شانه ها را برای محکم تر دیده شدن بالا نبر.",
      ],
      mistakes: [
        { title: "قاطی کردن آپ سوگی و آپ کوبی", description: "همه قدم ها یک اندازه می شوند و فرم از نظر داور خوانایی خود را از دست می دهد.", fix: "روی زمین دو طول قدم را نشانه گذاری کن و بخش های فرم را اول فقط با پا و بدون دست مرور کن." },
        { title: "چرخش با نگاه رو به جلو", description: "بدن به جهت تازه می چرخد اما چشم هنوز جهت قبلی را می بیند و تعادل و هدف فن گم می شود.", fix: "در تمرین آهسته، اول سر را به جهت تازه بچرخان، مکث کوتاه کن و بعد قدم و دست را کامل کن." },
        { title: "فرود سنگین بعد از آپ چاگی", description: "پا پس از ضربه جلو پرتاب می شود و ایستادن بعدی پهن یا کج شکل می گیرد.", fix: "ارتفاع ضربه را کم کن، زانو را پیش از فرود جمع کن و فرود را روی همان خط فرم تمرین کن." },
        { title: "دست آزاد رها شده", description: "دست مخالف هنگام مشت یا دفاع کنار بدن آویزان است و خط بدن ناتمام دیده می شود.", fix: "در هر تکرار، رسیدن دست فعال و جمع شدن دست مخالف را یک حرکت واحد حساب کن." },
      ],
      dose: [
        { level: "یادگیری", prescription: "۳ نوبت مرور نقشه و بخش ها با سرعت آهسته، هر نوبت با استراحت کوتاه" },
        { level: "تثبیت", prescription: "۵ اجرای کامل با ریتم متوسط و اصلاح فقط یک نکته در هر اجرا" },
        { level: "آمادگی آزمون", prescription: "۳ اجرای کامل مانند آزمون، با شروع و پایان رسمی و بدون توقف میان فرم" },
      ],
      doseMetrics: [
        { value: "۴ جهت", label: "مرور جداگانه بخش ها" },
        { value: "۵ اجرا", label: "اجرای کامل در نوبت تثبیت" },
        { value: "۱ نکته", label: "تمرکز اصلاح در هر اجرا" },
      ],
      doseNote: "در این فرم، اجرای آهسته و دقیق از تکرار زیاد و شلخته ارزشمندتر است؛ وقتی جهت یا ایستادن خراب شد، همان بخش را جدا اصلاح کن و بعد به اجرای کامل برگرد.",
      combinations: [
        "بخش دفاع پایین و مشت میانی در جهت های روبه رو، اول آهسته و بعد با ریتم فرم",
        "بخش آپ چاگی و فرود در ایستادن بعدی، با تمرکز بر جمع شدن زانو پیش از فرود",
        "بخش دفاع صورت و پاسخ دست، با حفظ نگاه و همزمانی دست و پا",
      ],
      combinationsNote: "این توالی ها برای تمرین بخش های خود فرم هستند و نباید ترتیب رسمی فرم را تغییر دهند؛ پس از هر تمرین بخشی، یک اجرای کامل بزن تا جای بخش در نقشه کلی گم نشود.",
      mastery: [
        "بدون نگاه کردن به پا، جهت ها و چرخش ها را درست اجرا می کنم.",
        "آپ سوگی و آپ کوبی از هم قابل تشخیص هستند.",
        "آپ چاگی بدون برهم خوردن تعادل به ایستادن بعدی می رسد.",
        "در پایان فرم به نقطه آغاز برمی گردم و ریتم اجرا یکدست می ماند.",
      ],
      related: [
        { name: "آپ چاگی", korean: "앞차기", subtitle: "ضربه شاخص این فرم", href: "/techniques/chagi/ap-chagi" },
        { name: "آرائه ماکی", korean: "아래막기", subtitle: "دفاع پایین پایه", href: "/techniques/maki/arae-maki" },
        { name: "آپ کوبی سوگی", korean: "앞굽이서기", subtitle: "ایستادن بلند فرم", href: "/techniques/seogi/ap-kubi-seogi" },
      ],
      movements: [
        { count: "۱", title: "حالت دست: ون آره ماکی", stance: "حالت پا: ون آپ سوگی", isNew: true, links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۲", title: "حالت دست: اورن مومتونگ بانده جیروگی", stance: "حالت پا: اورن آپ سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۳", title: "حالت دست: اورن آره ماکی", stance: "حالت پا: اورن آپ سوگی", isNew: true, links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۴", title: "حالت دست: ون مومتونگ بانده جیروگی", stance: "حالت پا: ون آپ سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۵", title: "حالت دست: ون آره ماکی", stance: "حالت پا: ون آپ کوبی سوگی", isNew: true, links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۶", title: "حالت دست: اورن مومتونگ بارو جیروگی", stance: "حالت پا: بدون تغییر، آپ کوبی سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۷", title: "حالت دست: ون مومتونگ آن ماکی", stance: "حالت پا: اورن آپ سوگی", isNew: true, links: [{ label: "مومتونگ آن ماکی", href: "/techniques/maki/momtong-an-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۸", title: "حالت دست: اورن مومتونگ بارو جیروگی", stance: "حالت پا: ون آپ سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۹", title: "حالت دست: اورن مومتونگ آن ماکی", stance: "حالت پا: ون آپ سوگی", isNew: true, links: [{ label: "مومتونگ آن ماکی", href: "/techniques/maki/momtong-an-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۰", title: "حالت دست: ون مومتونگ بارو جیروگی", stance: "حالت پا: اورن آپ سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۱", title: "حالت دست: اورن آره ماکی", stance: "حالت پا: اورن آپ کوبی سوگی", isNew: true, links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۱۲", title: "حالت دست: ون مومتونگ بارو جیروگی", stance: "حالت پا: بدون تغییر، آپ کوبی سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۱۳", title: "حالت دست: ون الگول ماکی", stance: "حالت پا: ون آپ سوگی", isNew: true, links: [{ label: "اولگول ماکی", href: "/techniques/maki/eolgul-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۴", title: "حالت دست: اورن مومتونگ بانده جیروگی", stance: "حالت پا: اورن آپ چاگی و اورن آپ سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۵", title: "حالت دست: اورن الگول ماکی", stance: "حالت پا: اورن آپ سوگی", isNew: true, links: [{ label: "اولگول ماکی", href: "/techniques/maki/eolgul-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۶", title: "حالت دست: ون مومتونگ بانده جیروگی", stance: "حالت پا: ون آپ چاگی و ون آپ سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۷", title: "حالت دست: ون آره ماکی", stance: "حالت پا: ون آپ کوبی سوگی", isNew: true, links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۱۸", title: "حالت دست: اورن مومتونگ بانده جیروگی و کی هاپ", stance: "حالت پا: اورن آپ کوبی سوگی", isNew: true, links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
      ],
      movementsSource: "بانده یعنی تکنیک دست موافق پای جلو و بارو یعنی تکنیک دست مخالف پای جلو. معنای نماد فرم بر پایه توضیح رسمی کوکی وون درباره پومسه های تگوک نوشته شده و دقت حرکت های پایه و ارائه اجرا با معیارهای قوانین مسابقات پومسه ورلد تکواندو سنجیده می شود.",
    },
  },
  "taegeuk-ee-jang": {
    item: {
      name: "تگوک ایی جانگ",
      korean: "태극 2장",
      latin: "Taegeuk Ee Jang",
      belt: "زرد",
      level: "مبتدی",
      uses: ["پومسه", "آزمون ارتقا", "تثبیت فن های پایه"],
      hint: "فرم دو کمربند زرد با نماد شادی و نشاط؛ فن های پایه فرم یک با ملایمت و قدرت و بدون تکنیک پایه تازه تکرار می شوند.",
    },
    detail: {
      summary:
        "آموزش تگوک ایی جانگ، فرم دو تکواندو و پومسه کمربند زرد، با ۱۸ حرکت و بر پایه فن های فرم یک ساخته شده است. نماد این فرم TAE و معنای آن شادی، آرامش درونی و استواری در ظاهر است؛ پس حرکت ها باید روان و سبک دیده شوند، اما پایان هر دفاع و ضربه قدرت روشن داشته باشد. آپ سوگی، آپ کوبی سوگی، دفاع های پایه، مومتونگ جیروگی و آپ چاگی در این فرم تثبیت می شوند و اولگول جیروگی در حرکت های هشت و ده، مشت را نخستین بار به سطح صورت می آورد. جدول حرکت های تگوک ایی جانگ در ادامه به ترتیب آمده و نام هر فن به صفحه آموزش همان فن وصل است.",
      phases: [
        { title: "۱. آرام و سبک شروع کن", subtitle: "معنای TAE در اجرا", description: "فرم را با بدن رها و نگاه روشن شروع کن. ملایمت یعنی حرکت روان و بدون گرفتگی، نه اجرای شل و بی قدرت." },
        { title: "۲. فن های پایه را تثبیت کن", subtitle: "همان فن ها، اجرای تمیزتر", description: "آپ سوگی، آپ کوبی سوگی، دفاع ها و مشت وسط همان فن های فرم یک هستند. در این مرحله کیفیت ایستادن و همزمانی دست و پا باید از فرم یک بهتر شود." },
        { title: "۳. آپ چاگی و مشت صورت را وصل کن", subtitle: "حرکت های هشت و ده", description: "در حرکت های هشت و ده، آپ چاگی به آپ کوبی سوگی می رسد و اولگول جیروگی در سطح صورت اجرا می شود. فرود پا و رسیدن مشت باید پیوسته و بدون مکث اضافه باشد." },
        { title: "۴. اجرای کامل با قدرت آرام", subtitle: "ریتم یکدست تا کی هاپ", description: "فرم را کامل اجرا کن و قدرت را در پایان هر فن نشان بده. شانه ها بالا نیایند و در حرکت پایانی، کی هاپ همزمان با مشت و ایستادن تمام شود." },
      ],
      steps: [
        { title: "نقشه فرم را مرور کن", description: "مسیر و جهت های فرم را آهسته راه برو و جای هر چرخش را پیش از اجرای قدرتی مشخص کن." },
        { title: "بخش های تکراری را جدا تمرین کن", description: "دفاع و مشت های دو سمت را جدا تمرین کن تا سمت چپ و راست از نظر طول قدم و ارتفاع دست یکدست شوند." },
        { title: "فرود آپ چاگی را کنترل کن", description: "بعد از آپ چاگی زانو را جمع کن و مستقیم در ایستادن خواسته شده فرود بیا؛ بدن نباید به جلو پرتاب شود." },
        { title: "ارتفاع مشت را نگه دار", description: "مومتونگ جیروگی در سطح تنه و اولگول جیروگی در سطح صورت است؛ این دو ارتفاع را در تمرین آهسته از هم جدا کن." },
        { title: "مانند آزمون اجرا کن", description: "یک اجرای کامل با شروع و پایان رسمی بزن و بازگشت به نقطه آغاز را با اجرای خودت مقایسه کن." },
      ],
      coachPoints: [
        "ملایمت و قدرت کنار هم دیده شوند؛ بدن رها و پایان فن محکم باشد.",
        "در آپ کوبی سوگی زانوی جلو خم و پای عقب کشیده بماند.",
        "دست مخالف در دفاع و مشت به کنار کمر جمع شود.",
        "اولگول جیروگی در سطح صورت اجرا شود و شانه برای بالا بردن مشت بالا نیاید.",
        "نگاه پیش از چرخش بدن به جهت تازه برسد.",
      ],
      mistakes: [
        { title: "شل اجرا کردن به نام ملایمت", description: "فن ها بدون پایان روشن و بدون قدرت تمام می شوند و معنای فرم دیده نمی شود.", fix: "سرعت را کم کن اما پایان هر دفاع و مشت را با بدن ثابت و دست جمع شده نگه دار." },
        { title: "قاطی کردن ارتفاع مشت ها", description: "مشت سطح تنه و مشت سطح صورت در یک ارتفاع اجرا می شوند.", fix: "حرکت های هشت و ده را جدا و آهسته تمرین کن و نام اولگول جیروگی را پیش از اجرا بگو." },
        { title: "فرود جلوتر از خط فرم", description: "بعد از آپ چاگی پا جلو پرتاب می شود و آپ کوبی سوگی یا آپ سوگی بعدی کج شکل می گیرد.", fix: "ارتفاع ضربه را کم کن، زانو را پیش از فرود جمع کن و فرود را روی خط فرم تمرین کن." },
        { title: "عجله در چرخش حرکت چهارده", description: "چرخش از حرکت سیزده به چهارده با نگاه و قدم ناهماهنگ انجام می شود.", fix: "این دو حرکت را جدا و آهسته تمرین کن؛ اول نگاه و جهت پا، بعد دفاع دست کامل شود." },
      ],
      dose: [
        { level: "یادگیری", prescription: "۳ نوبت مرور نقشه و بخش ها با سرعت آهسته، هر نوبت با استراحت کوتاه" },
        { level: "تثبیت", prescription: "۵ اجرای کامل با ریتم متوسط و اصلاح فقط یک نکته در هر اجرا" },
        { level: "آمادگی آزمون", prescription: "۳ اجرای کامل مانند آزمون، با شروع و پایان رسمی و بدون توقف میان فرم" },
      ],
      doseMetrics: [
        { value: "۱۸ حرکت", label: "حرکت های فرم دو" },
        { value: "۵ اجرا", label: "اجرای کامل در نوبت تثبیت" },
        { value: "۳ ماه", label: "زمان کمربند زرد تا سبز" },
      ],
      doseNote: "برای رفتن به کمربند سبز باید سه ماه از گرفتن کمربند زرد گذشته باشد. در این سه ماه، اجرای آرام و دقیق فرم دو از تکرار زیاد و شلخته ارزشمندتر است.",
      combinations: [
        "بخش آره ماکی و مومتونگ جیروگی در دو سمت، اول آهسته و بعد با ریتم فرم",
        "بخش آپ چاگی، فرود در آپ کوبی سوگی و اولگول جیروگی در حرکت های هشت و ده",
        "بخش اولگول ماکی و مومتونگ آن ماکی، با تمرکز بر ارتفاع دست و جهت نگاه",
      ],
      combinationsNote: "این توالی ها برای تمرین بخش های خود فرم هستند و نباید ترتیب رسمی فرم را تغییر دهند؛ پس از هر تمرین بخشی، یک اجرای کامل بزن.",
      mastery: [
        "فرم دو را با ملایمت و قدرت و بدون مکث اضافه اجرا می کنم.",
        "ارتفاع مومتونگ جیروگی و اولگول جیروگی از هم قابل تشخیص است.",
        "آپ چاگی بدون برهم خوردن تعادل به ایستادن بعدی می رسد.",
        "در پایان فرم به نقطه آغاز برمی گردم و کی هاپ با حرکت پایانی همزمان است.",
      ],
      related: [
        { name: "تگوک ایل جانگ", korean: "태극 1장", subtitle: "فرم یک کمربند سفید", href: "/techniques/poomsae/taegeuk-il-jang" },
        { name: "اولگول جیروگی", korean: "얼굴지르기", subtitle: "مشت سطح صورت در فرم دو", href: "/techniques/jirugi/eolgul-jirugi" },
        { name: "آپ چاگی", korean: "앞차기", subtitle: "ضربه پایه فرم دو", href: "/techniques/chagi/ap-chagi" },
      ],
      movements: [
        { count: "۱", title: "حالت دست: ون آره ماکی", stance: "حالت پا: ون آپ سوگی", links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۲", title: "حالت دست: اورن مومتونگ بانده جیروگی", stance: "حالت پا: اورن آپ کوبی سوگی", links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۳", title: "حالت دست: اورن آره ماکی", stance: "حالت پا: اورن آپ سوگی", links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۴", title: "حالت دست: ون مومتونگ بانده جیروگی", stance: "حالت پا: ون آپ کوبی سوگی", links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۵", title: "حالت دست: اورن مومتونگ آن ماکی", stance: "حالت پا: ون آپ سوگی", links: [{ label: "مومتونگ آن ماکی", href: "/techniques/maki/momtong-an-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۶", title: "حالت دست: ون مومتونگ آن ماکی", stance: "حالت پا: اورن آپ سوگی", links: [{ label: "مومتونگ آن ماکی", href: "/techniques/maki/momtong-an-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۷", title: "حالت دست: ون آره ماکی", stance: "حالت پا: ون آپ سوگی", links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۸", title: "حالت دست: اورن الگول بانده جیروگی", stance: "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی", isNew: true, newLinks: ["/techniques/jirugi/eolgul-jirugi"], links: [{ label: "اولگول جیروگی", href: "/techniques/jirugi/eolgul-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۹", title: "حالت دست: اورن آره ماکی", stance: "حالت پا: اورن آپ سوگی", links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۰", title: "حالت دست: ون الگول بانده جیروگی", stance: "حالت پا: ون آپ چاگی و ون آپ کوبی سوگی", isNew: true, newLinks: ["/techniques/jirugi/eolgul-jirugi"], links: [{ label: "اولگول جیروگی", href: "/techniques/jirugi/eolgul-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ کوبی سوگی", href: "/techniques/seogi/ap-kubi-seogi" }] },
        { count: "۱۱", title: "حالت دست: ون الگول ماکی", stance: "حالت پا: ون آپ سوگی", links: [{ label: "اولگول ماکی", href: "/techniques/maki/eolgul-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۲", title: "حالت دست: اورن الگول ماکی", stance: "حالت پا: اورن آپ سوگی", links: [{ label: "اولگول ماکی", href: "/techniques/maki/eolgul-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۳", title: "حالت دست: اورن مومتونگ آن ماکی", stance: "حالت پا: ون آپ سوگی", links: [{ label: "مومتونگ آن ماکی", href: "/techniques/maki/momtong-an-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۴", title: "حالت دست: ون مومتونگ آن ماکی", stance: "حالت پا: اورن آپ سوگی با چرخش دیرو دورا", links: [{ label: "مومتونگ آن ماکی", href: "/techniques/maki/momtong-an-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۵", title: "حالت دست: ون آره ماکی", stance: "حالت پا: ون آپ سوگی", links: [{ label: "آره ماکی", href: "/techniques/maki/arae-maki" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۶", title: "حالت دست: اورن مومتونگ بانده جیروگی", stance: "حالت پا: اورن آپ چاگی و اورن آپ سوگی", links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۷", title: "حالت دست: ون مومتونگ بانده جیروگی", stance: "حالت پا: ون آپ چاگی و ون آپ سوگی", links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
        { count: "۱۸", title: "حالت دست: اورن مومتونگ بانده جیروگی و کی هاپ", stance: "حالت پا: اورن آپ چاگی و اورن آپ سوگی", links: [{ label: "مومتونگ جیروگی", href: "/techniques/jirugi/ap-jumeok-jirugi" }, { label: "آپ چاگی", href: "/techniques/chagi/ap-chagi" }, { label: "آپ سوگی", href: "/techniques/seogi/ap-seogi" }] },
      ],
      movementsSource: "بانده یعنی تکنیک دست موافق پای جلو و بارو یعنی تکنیک دست مخالف پای جلو. معنای نماد فرم بر پایه توضیح رسمی کوکی وون درباره پومسه های تگوک نوشته شده و دقت حرکت های پایه و ارائه اجرا با معیارهای قوانین مسابقات پومسه ورلد تکواندو سنجیده می شود. در این فرم فقط اولگول جیروگی فن تازه است.",
    },
  },
  "taegeuk-sam-jang": {
  "item": {
    "name": "تگوک سام جانگ",
    "korean": "태극 3장",
    "latin": "Taegeuk Sam Jang",
    "belt": "سبز",
    "level": "متوسط",
    "uses": [
      "پومسه",
      "آزمون ارتقا",
      "سرعت و قدرت"
    ],
    "hint": "فرم سه کمربند سبز با نماد RI یعنی آتش و خورشید؛ دو مشت پیاپی، ضربه لبه دست و دیت کوبی سوگی در آن تازه است."
  },
  "detail": {
    "summary": "آموزش تگوک سام جانگ، فرم سه تکواندو و پومسه کمربند سبز، با ۲۰ حرکت اجرا می شود. نماد این فرم RI و معنای آن آتش و خورشید است؛ روشنایی، گرما و انرژی مهارشده ای که باید در اجرا دیده شود. ریتم فرم از دو فرم قبلی تندتر است و آپ چاگی بی درنگ به مومتونگ دوبون جیروگی می رسد. هان سوننال موک چیگی، هان سوننال مومتونگ پاکات ماکی و دیت کوبی سوگی فن های تازه این فرم هستند. جدول حرکت های تگوک سام جانگ در ادامه به ترتیب آمده و نام هر فن به صفحه آموزش همان فن وصل است.",
    "phases": [
      {
        "title": "۱. آتش را مهار کن",
        "subtitle": "انرژی با کنترل",
        "description": "فرم را پرشور اما کنترل شده اجرا کن؛ سرعت بدون پایان تمیز فن، آتش مهارنشده است و در داوری امتیاز نمی آورد."
      },
      {
        "title": "۲. آپ چاگی و دو مشت",
        "subtitle": "حرکت های دو و چهار",
        "description": "آپ چاگی را به فرود در آپ کوبی سوگی وصل کن و مومتونگ دوبون جیروگی را با دو مشت جدا و روشن بزن."
      },
      {
        "title": "۳. لبه دست و دیت کوبی",
        "subtitle": "حرکت های پنج تا ده",
        "description": "هان سوننال موک چیگی و دفاع لبه دست را با نشستن درست در دیت کوبی سوگی تمرین کن تا دست و پا همزمان تمام شوند."
      },
      {
        "title": "۴. اجرای کامل پرریتم",
        "subtitle": "تا کی هاپ پایانی",
        "description": "فرم را کامل با ریتم یکدست اجرا کن و در حرکت پایانی کی هاپ را همزمان با مشت و ایستادن تمام کن."
      }
    ],
    "steps": [
      {
        "title": "ایستادن را ثابت کن",
        "description": "ایستادن خواسته شده در فرم را بساز و نگاه را روی جهت فن نگه دار."
      },
      {
        "title": "مسیر را آهسته برو",
        "description": "تگوک سام جانگ را اول بدون قدرت و با مسیر کامل اجرا کن تا جای دست و پا روشن شود."
      },
      {
        "title": "دست و پا را همزمان تمام کن",
        "description": "فرود پا و رسیدن دست به جای نهایی باید همزمان باشد."
      },
      {
        "title": "دو سمت را برابر کن",
        "description": "همان حرکت را در سمت مخالف با همان طول قدم و ارتفاع دست اجرا کن."
      },
      {
        "title": "به فرم وصل کن",
        "description": "بخش مربوط در تگوک سام جانگ را کامل تمرین کن و بعد یک اجرای کامل فرم بزن."
      }
    ],
    "coachPoints": [
      "نگاه پیش از چرخش بدن به جهت تازه برسد.",
      "پایان فن تمیز و ثابت باشد و بدن بعد از آن تاب نخورد.",
      "دست مخالف به کنار کمر جمع شود و آویزان نماند.",
      "طول قدم و ارتفاع دست در دو سمت برابر باشد.",
      "قدرت از نشستن درست در ایستادن و چرخش کوتاه کمر بیاید."
    ],
    "mistakes": [
      {
        "title": "دو مشت یکی دیده می شود",
        "description": "مشت دوم پژواک مشت اول است و جدا دیده نمی شود.",
        "fix": "ریتم را آهسته کن و پایان هر دو مشت را ثابت نگه دار."
      },
      {
        "title": "دیت کوبی شبیه آپ سوگی می شود",
        "description": "وزن روی هر دو پا پخش می شود و نشستن عقب دیده نمی شود.",
        "fix": "وزن را روی پای عقب بنشان و پای جلو را سبک نگه دار."
      },
      {
        "title": "لبه دست با مچ شکسته",
        "description": "مچ هنگام ضربه یا دفاع لبه دست خم می شود.",
        "fix": "انگشت ها را کشیده و چسبیده و راستای ساعد و دست را یک خط نگه دار."
      },
      {
        "title": "عجله در پایان فرم",
        "description": "حرکت های پایانی تند و شلخته اجرا می شوند و کی هاپ از مشت جدا می افتد.",
        "fix": "بخش پایانی را جدا و آهسته تمرین کن و بعد به اجرای کامل برگرد."
      }
    ],
    "dose": [
      {
        "level": "یادگیری",
        "prescription": "۳ ست ۸ تکرار آهسته برای هر سمت، با استراحت ۶۰ ثانیه"
      },
      {
        "level": "تثبیت",
        "prescription": "۴ ست ۱۰ تکرار با ریتم فرم، با استراحت ۴۵ تا ۶۰ ثانیه"
      },
      {
        "level": "آمادگی آزمون",
        "prescription": "۵ اجرای بخش مربوط در فرم با شروع و پایان رسمی"
      }
    ],
    "doseMetrics": [
      {
        "value": "۲۰ حرکت",
        "label": "حرکت های فرم سه"
      },
      {
        "value": "۵ اجرا",
        "label": "اجرای کامل در نوبت تثبیت"
      },
      {
        "value": "۴ ماه",
        "label": "زمان کمربند سبز تا آبی"
      }
    ],
    "doseNote": "از کمربند سبز تا آبی چهار ماه کامل باید گذشته باشد. در این چهار ماه، سرعت فرم سه را فقط با پایان تمیز هر فن بالا ببر.",
    "combinations": [
      [
        "آپ چاگی",
        "آپ کوبی سوگی",
        "مومتونگ دوبون جیروگی"
      ],
      [
        "هان سوننال موک چیگی",
        "هان سوننال مومتونگ پاکات ماکی",
        "مومتونگ بارو جیروگی"
      ],
      [
        "آره ماکی",
        "مومتونگ بارو جیروگی",
        "کی هاپ"
      ]
    ],
    "combinationsNote": "این توالی ها برای تمرین بخش های خود فرم هستند و نباید ترتیب رسمی فرم را تغییر دهند؛ پس از هر تمرین بخشی، یک اجرای کامل بزن.",
    "mastery": [
      "فرم سه را با ریتم تند و پایان تمیز هر فن اجرا می کنم.",
      "دو مشت پیاپی جدا و کامل دیده می شوند.",
      "دیت کوبی سوگی از آپ سوگی و آپ کوبی سوگی قابل تشخیص است.",
      "در پایان فرم به نقطه آغاز برمی گردم و کی هاپ همزمان است."
    ],
    "related": [
      {
        "name": "تگوک سا جانگ",
        "korean": "태극 4장",
        "subtitle": "فرم چهار کمربند سبز",
        "href": "/techniques/poomsae/taegeuk-sa-jang"
      },
      {
        "name": "مومتونگ دوبون جیروگی",
        "korean": "몸통두번지르기",
        "subtitle": "دو مشت پیاپی فرم سه",
        "href": "/techniques/jirugi/momtong-dubon-jirugi"
      },
      {
        "name": "دیت کوبی سوگی",
        "korean": "뒷굽이서기",
        "subtitle": "ایستادن تازه فرم سه",
        "href": "/techniques/seogi/dwit-kubi-seogi"
      }
    ],
    "movements": [
      {
        "count": "۱",
        "title": "حالت دست: ون آره ماکی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۲",
        "title": "حالت دست: مومتونگ دوبون جیروگی",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ دوبون جیروگی",
            "href": "/techniques/jirugi/momtong-dubon-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/momtong-dubon-jirugi"
        ]
      },
      {
        "count": "۳",
        "title": "حالت دست: اورن آره ماکی",
        "stance": "حالت پا: اورن آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۴",
        "title": "حالت دست: مومتونگ دوبون جیروگی",
        "stance": "حالت پا: ون آپ چاگی و ون آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ دوبون جیروگی",
            "href": "/techniques/jirugi/momtong-dubon-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/momtong-dubon-jirugi"
        ]
      },
      {
        "count": "۵",
        "title": "حالت دست: اورن هان سوننال موک چیگی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "هان سوننال موک چیگی",
            "href": "/techniques/jirugi/han-sonnal-mok-chigi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/han-sonnal-mok-chigi"
        ]
      },
      {
        "count": "۶",
        "title": "حالت دست: ون هان سوننال موک چیگی",
        "stance": "حالت پا: اورن آپ سوگی",
        "links": [
          {
            "label": "هان سوننال موک چیگی",
            "href": "/techniques/jirugi/han-sonnal-mok-chigi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/han-sonnal-mok-chigi"
        ]
      },
      {
        "count": "۷",
        "title": "حالت دست: ون هان سوننال مومتونگ پاکات ماکی",
        "stance": "حالت پا: اورن دیت کوبی سوگی",
        "links": [
          {
            "label": "هان سوننال مومتونگ پاکات ماکی",
            "href": "/techniques/maki/han-sonnal-momtong-bakkat-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/han-sonnal-momtong-bakkat-maki",
          "/techniques/seogi/dwit-kubi-seogi"
        ]
      },
      {
        "count": "۸",
        "title": "حالت دست: اورن مومتونگ بارو جیروگی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      },
      {
        "count": "۹",
        "title": "حالت دست: اورن هان سوننال مومتونگ پاکات ماکی",
        "stance": "حالت پا: ون دیت کوبی سوگی",
        "links": [
          {
            "label": "هان سوننال مومتونگ پاکات ماکی",
            "href": "/techniques/maki/han-sonnal-momtong-bakkat-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/han-sonnal-momtong-bakkat-maki",
          "/techniques/seogi/dwit-kubi-seogi"
        ]
      },
      {
        "count": "۱۰",
        "title": "حالت دست: ون مومتونگ بارو جیروگی",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      },
      {
        "count": "۱۱",
        "title": "حالت دست: اورن مومتونگ آن ماکی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۲",
        "title": "حالت دست: ون مومتونگ آن ماکی",
        "stance": "حالت پا: اورن آپ سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۳",
        "title": "حالت دست: ون آره ماکی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۴",
        "title": "حالت دست: مومتونگ دوبون جیروگی",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ دوبون جیروگی",
            "href": "/techniques/jirugi/momtong-dubon-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/momtong-dubon-jirugi"
        ]
      },
      {
        "count": "۱۵",
        "title": "حالت دست: اورن آره ماکی",
        "stance": "حالت پا: اورن آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۶",
        "title": "حالت دست: مومتونگ دوبون جیروگی",
        "stance": "حالت پا: ون آپ چاگی و ون آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ دوبون جیروگی",
            "href": "/techniques/jirugi/momtong-dubon-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/momtong-dubon-jirugi"
        ]
      },
      {
        "count": "۱۷",
        "title": "حالت دست: ون آره ماکی و اورن مومتونگ بارو جیروگی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۸",
        "title": "حالت دست: اورن آره ماکی و ون مومتونگ بارو جیروگی",
        "stance": "حالت پا: اورن آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۹",
        "title": "حالت دست: ون آره ماکی و اورن مومتونگ بارو جیروگی",
        "stance": "حالت پا: ون آپ چاگی و ون آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۲۰",
        "title": "حالت دست: اورن آره ماکی و ون مومتونگ بارو جیروگی و کی هاپ",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ سوگی",
        "links": [
          {
            "label": "آره ماکی",
            "href": "/techniques/maki/arae-maki"
          },
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      }
    ],
    "movementsSource": "بانده یعنی تکنیک دست موافق پای جلو و بارو یعنی تکنیک دست مخالف پای جلو. معنای نماد فرم بر پایه توضیح رسمی کوکی وون درباره پومسه های تگوک نوشته شده و دقت حرکت های پایه و ارائه اجرا با معیارهای قوانین مسابقات پومسه ورلد تکواندو سنجیده می شود. در این فرم مومتونگ دوبون جیروگی، هان سوننال موک چیگی، هان سوننال مومتونگ پاکات ماکی و دیت کوبی سوگی فن های تازه هستند."
  }
},
  "taegeuk-sa-jang": {
  "item": {
    "name": "تگوک سا جانگ",
    "korean": "태극 4장",
    "latin": "Taegeuk Sa Jang",
    "belt": "سبز",
    "level": "متوسط",
    "uses": [
      "پومسه",
      "آزمون ارتقا",
      "تعادل و هماهنگی"
    ],
    "hint": "فرم چهار کمربند سبز با نماد JIN یعنی رعد؛ دفاع دو لبه دست، ضربه نوک انگشت، یوپ چاگی و پشت مشت در آن تازه است."
  },
  "detail": {
    "summary": "آموزش تگوک سا جانگ، فرم چهار تکواندو و پومسه کمربند سبز، با ۲۰ حرکت اجرا می شود. نماد این فرم JIN و معنای آن رعد است؛ قدرت و وقاری که در برابر خطر آرام می ماند. این فرم از نظر تعادل و هماهنگی از فرم های قبلی سخت تر است؛ سون نال گودورو مومتونگ ماکی، پیون سون کئوت سوو جیروگی، جبی پوم سون نال موک چیگی، دو یوپ چاگی پیاپی، پاکات پال موک مومتونگ پاکات ماکی و دونگ جوموک الگول آپ چیگی فن های تازه آن هستند. جدول حرکت های تگوک سا جانگ در ادامه به ترتیب آمده و نام هر فن به صفحه آموزش همان فن وصل است.",
    "phases": [
      {
        "title": "۱. قدرت آرام رعد",
        "subtitle": "معنای JIN در اجرا",
        "description": "فرم را محکم و باوقار اجرا کن؛ قدرت در پایان هر فن دیده شود، نه در عجله و تاب خوردن بدن."
      },
      {
        "title": "۲. دو لبه دست و نوک انگشت",
        "subtitle": "حرکت های یک تا چهار",
        "description": "سون نال گودورو مومتونگ ماکی و پیون سون کئوت سوو جیروگی را در دو سمت برابر و با دست های همزمان تمرین کن."
      },
      {
        "title": "۳. دو یوپ چاگی پیاپی",
        "subtitle": "حرکت های هفت و هشت",
        "description": "تعادل را در هر دو یوپ چاگی نگه دار و فرود دوم را مستقیم به دیت کوبی سوگی و دفاع دو لبه دست برسان."
      },
      {
        "title": "۴. اجرای کامل باوقار",
        "subtitle": "تا کی هاپ پایانی",
        "description": "فرم را کامل اجرا کن و در حرکت پایانی، مومتونگ آن ماکی و دو مشت و کی هاپ را همزمان و تمیز تمام کن."
      }
    ],
    "steps": [
      {
        "title": "ایستادن را ثابت کن",
        "description": "ایستادن خواسته شده در فرم را بساز و نگاه را روی جهت فن نگه دار."
      },
      {
        "title": "مسیر را آهسته برو",
        "description": "تگوک سا جانگ را اول بدون قدرت و با مسیر کامل اجرا کن تا جای دست و پا روشن شود."
      },
      {
        "title": "دست و پا را همزمان تمام کن",
        "description": "فرود پا و رسیدن دست به جای نهایی باید همزمان باشد."
      },
      {
        "title": "دو سمت را برابر کن",
        "description": "همان حرکت را در سمت مخالف با همان طول قدم و ارتفاع دست اجرا کن."
      },
      {
        "title": "به فرم وصل کن",
        "description": "بخش مربوط در تگوک سا جانگ را کامل تمرین کن و بعد یک اجرای کامل فرم بزن."
      }
    ],
    "coachPoints": [
      "نگاه پیش از چرخش بدن به جهت تازه برسد.",
      "پایان فن تمیز و ثابت باشد و بدن بعد از آن تاب نخورد.",
      "دست مخالف به کنار کمر جمع شود و آویزان نماند.",
      "طول قدم و ارتفاع دست در دو سمت برابر باشد.",
      "قدرت از نشستن درست در ایستادن و چرخش کوتاه کمر بیاید."
    ],
    "mistakes": [
      {
        "title": "از دست رفتن تعادل در یوپ چاگی",
        "description": "بدن در ضربه دوم تاب می خورد و فرود کج می شود.",
        "fix": "ارتفاع ضربه را کم کن و فرود اول را پیش از ضربه دوم ثابت کن."
      },
      {
        "title": "دو دست ناهمزمان",
        "description": "در دفاع دو لبه دست و جبی پوم سون نال موک چیگی یک دست زودتر تمام می شود.",
        "fix": "حرکت را آهسته کن و رسیدن همزمان دو دست را تمرین کن."
      },
      {
        "title": "فرود آپ چاگی در خط سوم",
        "description": "در حرکت های ده و دوازده فرود پس از آپ چاگی در دیت کوبی سوگی هم سمت ضربه نیست و جای فرم عوض می شود.",
        "fix": "پس از ضربه در همان سمت ضربه در دیت کوبی سوگی فرود بیا و مومتونگ آن ماکی را همزمان تمام کن."
      },
      {
        "title": "شل شدن پایان فرم",
        "description": "دو مشت پایانی و کی هاپ از هم جدا می افتند.",
        "fix": "بخش پایانی را جدا تمرین کن و بعد به اجرای کامل برگرد."
      }
    ],
    "dose": [
      {
        "level": "یادگیری",
        "prescription": "۳ ست ۸ تکرار آهسته برای هر سمت، با استراحت ۶۰ ثانیه"
      },
      {
        "level": "تثبیت",
        "prescription": "۴ ست ۱۰ تکرار با ریتم فرم، با استراحت ۴۵ تا ۶۰ ثانیه"
      },
      {
        "level": "آمادگی آزمون",
        "prescription": "۵ اجرای بخش مربوط در فرم با شروع و پایان رسمی"
      }
    ],
    "doseMetrics": [
      {
        "value": "۲۰ حرکت",
        "label": "حرکت های فرم چهار"
      },
      {
        "value": "۵ اجرا",
        "label": "اجرای کامل در نوبت تثبیت"
      },
      {
        "value": "۴ ماه",
        "label": "زمان کمربند سبز تا آبی"
      }
    ],
    "doseNote": "از کمربند سبز تا آبی چهار ماه کامل باید گذشته باشد. در این چهار ماه، تعادل دو یوپ چاگی و همزمانی دو دست را پیش از سرعت کامل کن.",
    "combinations": [
      [
        "سون نال گودورو مومتونگ ماکی",
        "پیون سون کئوت سوو جیروگی",
        "جبی پوم سون نال موک چیگی"
      ],
      [
        "یوپ چاگی",
        "یوپ چاگی",
        "سون نال گودورو مومتونگ ماکی"
      ],
      [
        "مومتونگ آن ماکی",
        "مومتونگ دوبون جیروگی",
        "کی هاپ"
      ]
    ],
    "combinationsNote": "این توالی ها برای تمرین بخش های خود فرم هستند و نباید ترتیب رسمی فرم را تغییر دهند؛ پس از هر تمرین بخشی، یک اجرای کامل بزن.",
    "mastery": [
      "فرم چهار را محکم و باوقار و بدون تاب خوردن اجرا می کنم.",
      "دو یوپ چاگی پیاپی با تعادل کامل اجرا می شوند.",
      "دو دست در دفاع دو لبه دست همزمان تمام می شوند.",
      "در پایان فرم به نقطه آغاز برمی گردم و کی هاپ همزمان است."
    ],
    "related": [
      {
        "name": "تگوک سام جانگ",
        "korean": "태극 3장",
        "subtitle": "فرم سه کمربند سبز",
        "href": "/techniques/poomsae/taegeuk-sam-jang"
      },
      {
        "name": "یوپ چاگی",
        "korean": "옆차기",
        "subtitle": "ضربه پهلو فرم چهار",
        "href": "/techniques/chagi/yeop-chagi"
      },
      {
        "name": "سون نال گودورو مومتونگ ماکی",
        "korean": "손날몸통막기",
        "subtitle": "دفاع دو لبه دست فرم چهار",
        "href": "/techniques/maki/sonnal-momtong-maki"
      }
    ],
    "movements": [
      {
        "count": "۱",
        "title": "حالت دست: ون سون نال گودورو مومتونگ ماکی",
        "stance": "حالت پا: اورن دیت کوبی سوگی",
        "links": [
          {
            "label": "سون نال گودورو مومتونگ ماکی",
            "href": "/techniques/maki/sonnal-momtong-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/sonnal-momtong-maki"
        ]
      },
      {
        "count": "۲",
        "title": "حالت دست: اورن پیون سون کئوت سوو جیروگی",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "پیون سون کئوت سوو جیروگی",
            "href": "/techniques/jirugi/pyeonsonkkeut-sewo-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/pyeonsonkkeut-sewo-jirugi"
        ]
      },
      {
        "count": "۳",
        "title": "حالت دست: اورن سون نال گودورو مومتونگ ماکی",
        "stance": "حالت پا: ون دیت کوبی سوگی",
        "links": [
          {
            "label": "سون نال گودورو مومتونگ ماکی",
            "href": "/techniques/maki/sonnal-momtong-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/sonnal-momtong-maki"
        ]
      },
      {
        "count": "۴",
        "title": "حالت دست: ون پیون سون کئوت سوو جیروگی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "پیون سون کئوت سوو جیروگی",
            "href": "/techniques/jirugi/pyeonsonkkeut-sewo-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/pyeonsonkkeut-sewo-jirugi"
        ]
      },
      {
        "count": "۵",
        "title": "حالت دست: جبی پوم سون نال موک چیگی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "جبی پوم سون نال موک چیگی",
            "href": "/techniques/jirugi/jebipoom-mok-chigi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/jebipoom-mok-chigi"
        ]
      },
      {
        "count": "۶",
        "title": "حالت دست: ون مومتونگ بارو جیروگی",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      },
      {
        "count": "۷",
        "title": "حالت دست: بدون حالت دست",
        "stance": "حالت پا: ون یوپ چاگی",
        "links": [
          {
            "label": "یوپ چاگی",
            "href": "/techniques/chagi/yeop-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/chagi/yeop-chagi"
        ]
      },
      {
        "count": "۸",
        "title": "حالت دست: اورن سون نال گودورو مومتونگ ماکی",
        "stance": "حالت پا: اورن یوپ چاگی و ون دیت کوبی سوگی",
        "links": [
          {
            "label": "سون نال گودورو مومتونگ ماکی",
            "href": "/techniques/maki/sonnal-momtong-maki"
          },
          {
            "label": "یوپ چاگی",
            "href": "/techniques/chagi/yeop-chagi"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/sonnal-momtong-maki",
          "/techniques/chagi/yeop-chagi"
        ]
      },
      {
        "count": "۹",
        "title": "حالت دست: ون پاکات پال موک مومتونگ پاکات ماکی",
        "stance": "حالت پا: اورن دیت کوبی سوگی",
        "links": [
          {
            "label": "پاکات پال موک مومتونگ پاکات ماکی",
            "href": "/techniques/maki/momtong-bakkat-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/momtong-bakkat-maki"
        ]
      },
      {
        "count": "۱۰",
        "title": "حالت دست: اورن مومتونگ آن ماکی",
        "stance": "حالت پا: اورن آپ چاگی و اورن دیت کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ]
      },
      {
        "count": "۱۱",
        "title": "حالت دست: اورن پاکات پال موک مومتونگ پاکات ماکی",
        "stance": "حالت پا: ون دیت کوبی سوگی",
        "links": [
          {
            "label": "پاکات پال موک مومتونگ پاکات ماکی",
            "href": "/techniques/maki/momtong-bakkat-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/momtong-bakkat-maki"
        ]
      },
      {
        "count": "۱۲",
        "title": "حالت دست: ون مومتونگ آن ماکی",
        "stance": "حالت پا: ون آپ چاگی و ون دیت کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ]
      },
      {
        "count": "۱۳",
        "title": "حالت دست: جبی پوم سون نال موک چیگی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "جبی پوم سون نال موک چیگی",
            "href": "/techniques/jirugi/jebipoom-mok-chigi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/jebipoom-mok-chigi"
        ]
      },
      {
        "count": "۱۴",
        "title": "حالت دست: اورن دونگ جوموک الگول آپ چیگی",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "دونگ جوموک الگول آپ چیگی",
            "href": "/techniques/jirugi/deungjumeok-ap-chigi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/deungjumeok-ap-chigi"
        ]
      },
      {
        "count": "۱۵",
        "title": "حالت دست: ون مومتونگ آن ماکی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۶",
        "title": "حالت دست: اورن مومتونگ بارو جیروگی",
        "stance": "حالت پا: بدون تغییر، ون آپ سوگی",
        "links": [
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۷",
        "title": "حالت دست: اورن مومتونگ آن ماکی",
        "stance": "حالت پا: اورن آپ سوگی با چرخش دیرو دورا",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۸",
        "title": "حالت دست: ون مومتونگ بارو جیروگی",
        "stance": "حالت پا: بدون تغییر، اورن آپ سوگی",
        "links": [
          {
            "label": "مومتونگ جیروگی",
            "href": "/techniques/jirugi/ap-jumeok-jirugi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ]
      },
      {
        "count": "۱۹",
        "title": "حالت دست: ون مومتونگ آن ماکی و مومتونگ دوبون جیروگی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "مومتونگ دوبون جیروگی",
            "href": "/techniques/jirugi/momtong-dubon-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      },
      {
        "count": "۲۰",
        "title": "حالت دست: اورن مومتونگ آن ماکی و مومتونگ دوبون جیروگی و کی هاپ",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "مومتونگ دوبون جیروگی",
            "href": "/techniques/jirugi/momtong-dubon-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      }
    ],
    "movementsSource": "بانده یعنی تکنیک دست موافق پای جلو و بارو یعنی تکنیک دست مخالف پای جلو. معنای نماد فرم بر پایه توضیح رسمی کوکی وون درباره پومسه های تگوک نوشته شده و دقت حرکت های پایه و ارائه اجرا با معیارهای قوانین مسابقات پومسه ورلد تکواندو سنجیده می شود. در این فرم سون نال گودورو مومتونگ ماکی، پیون سون کئوت سوو جیروگی، جبی پوم سون نال موک چیگی، یوپ چاگی، پاکات پال موک مومتونگ پاکات ماکی و دونگ جوموک الگول آپ چیگی فن های تازه هستند."
  }
},
};
