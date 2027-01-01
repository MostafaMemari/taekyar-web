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
};
