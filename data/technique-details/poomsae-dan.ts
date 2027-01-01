import type { TechniqueDetail, TechniqueItem } from "../techniques";

export interface TechniqueContentEntry {
  item: Partial<TechniqueItem>;
  detail: TechniqueDetail;
}

export const POOMSAE_DAN_CONTENT: Record<string, TechniqueContentEntry> = {
  "koryo": {
  "item": {
    "name": "پومسه کوریو",
    "korean": "고려",
    "latin": "Koryo",
    "belt": "مشکی",
    "level": "پیشرفته",
    "uses": [
      "پومسه",
      "آزمون پوم دو و دان دو"
    ],
    "hint": "پومسه کوریو فرم آزمون پوم دو و دان دو است و ۳۰ حرکت دارد."
  },
  "detail": {
    "summary": "آموزش پومسه کوریو، فرم آزمون پوم دو و دان دو تکواندو، با ۳۰ حرکت اجرا می شود. کوریو نام سلسله ای تاریخی در کره است و در آموزش رسمی کوکی وون، روحیه استوار و دانش و هنر رزمی در کنار هم در این فرم دیده می شود. آماده باش تونگ میلگی جونبی سوگی، دو یوپ چاگی پیاپی، آگی سون کال چیبی، موروپ کوکی و پیوجوک جیروگی از بخش های تازه این فرم هستند. جدول حرکت های پومسه کوریو در ادامه به ترتیب آمده و نام هر فن به صفحه آموزش همان فن وصل است.",
    "phases": [
      {
        "title": "۱. آماده سازی",
        "subtitle": "نگاه و جای بدن",
        "description": "پیش از اجرای پومسه کوریو نگاه را روی جهت فن نگه دار و بدن را بدون تاب اضافه آماده کن."
      },
      {
        "title": "۲. مسیر فن",
        "subtitle": "حرکت کوتاه و روشن",
        "description": "پومسه کوریو را در مسیر درست و با چرخش کوتاه کمر اجرا کن تا دست و پا همزمان به پایان برسند."
      },
      {
        "title": "۳. پایان ثابت",
        "subtitle": "تعادل و کنترل",
        "description": "پایان فن را ثابت نگه دار، شانه ها را پایین بیاور و دست مخالف را در جای درست جمع کن."
      },
      {
        "title": "۴. وصل به فرم",
        "subtitle": "پومسه کوریو",
        "description": "بخش مربوط در پومسه کوریو را تمرین کن و بعد یک اجرای کامل فرم بزن."
      }
    ],
    "steps": [
      {
        "title": "ایستادن را بساز",
        "description": "ایستادن خواسته شده در فرم را بساز و نگاه را روی جهت فن نگه دار."
      },
      {
        "title": "مسیر را آهسته برو",
        "description": "پومسه کوریو را اول بدون قدرت و با مسیر کامل اجرا کن تا جای دست و پا روشن شود."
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
        "description": "بخش مربوط در پومسه کوریو را کامل تمرین کن و بعد یک اجرای کامل فرم بزن."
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
        "title": "عجله در مسیر فن",
        "description": "فن پیش از کامل شدن مسیر تمام می شود و پایان آن خوانا نیست.",
        "fix": "مسیر را آهسته و با شمارش تمرین کن و بعد سرعت را بالا ببر."
      },
      {
        "title": "تاب خوردن بدن",
        "description": "بعد از پایان فن بدن تاب می خورد و تعادل ایستادن از دست می رود.",
        "fix": "پایان فن را دو ثانیه ثابت نگه دار و نگاه را روی هدف بگذار."
      },
      {
        "title": "دست مخالف رها",
        "description": "دست مخالف آویزان می ماند و قدرت چرخش کمر کم می شود.",
        "fix": "دست مخالف را همزمان با فن به کنار کمر جمع کن."
      },
      {
        "title": "دو سمت نابرابر",
        "description": "طول قدم یا ارتفاع دست در دو سمت یکی نیست.",
        "fix": "هر دو سمت را رو به روی آینه با شمارش برابر تمرین کن."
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
        "value": "۳۰ حرکت",
        "label": "حرکت های پومسه کوریو"
      },
      {
        "value": "۵ اجرا",
        "label": "اجرای کامل در نوبت تثبیت"
      },
      {
        "value": "۱ سال",
        "label": "زمان پوم و دان یک تا دو"
      }
    ],
    "doseNote": "برای رفتن از پوم یک یا دان یک به پوم دو یا دان دو باید یک سال کامل از گرفتن پوم یک یا دان یک گذشته باشد. پوم یک زیر پانزده سال و پوم یک بالای شانزده سال پوم دو می گیرند و دان یک بالای شانزده سال دان دو می گیرد.",
    "combinations": [
      [
        "پومسه کوریو",
        "پومسه کوریو"
      ],
      [
        "پومسه کوریو",
        "پومسه کوریو"
      ]
    ],
    "combinationsNote": "فن را جدا تمرین کن و بعد در همان بخش فرم با ریتم کامل اجرا کن.",
    "mastery": [
      "جای پومسه کوریو در پومسه کوریو را بدون مکث پیدا می کنم.",
      "پایان فن در هر دو سمت ثابت و هم ارتفاع است.",
      "دست و پا همزمان به پایان می رسند.",
      "در اجرای کامل فرم تعادل ایستادن حفظ می شود."
    ],
    "related": [
      {
        "name": "تگوک پال جانگ",
        "korean": "태극 8장",
        "subtitle": "فرم هشت کمربند قرمز",
        "href": "/techniques/poomsae/taegeuk-pal-jang"
      }
    ],
    "movements": [
      {
        "count": "۲",
        "title": "حالت دست: ون سون نال ماکی",
        "stance": "حالت پا: ون دیت کوبی سوگی",
        "links": [
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          },
          {
            "label": "سون نال ماکی",
            "href": "/techniques/maki/sonnal-maki"
          }
        ]
      },
      {
        "count": "۳",
        "title": "حالت دست: اورن هان سون نال پاکات اوپو چیگی",
        "stance": "حالت پا: گودوپ یوپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "هان سون نال پاکات اوپو چیگی",
            "href": "/techniques/jirugi/sonnal-bakkat-chigi"
          },
          {
            "label": "گودوپ یوپ چاگی",
            "href": "/techniques/chagi/geodeup-yeop-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "یوپ چاگی",
            "href": "/techniques/chagi/yeop-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/sonnal-bakkat-chigi",
          "/techniques/chagi/geodeup-yeop-chagi"
        ]
      },
      {
        "count": "۴",
        "title": "حالت دست: ون مومتونگ بارو جیروگی",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      },
      {
        "count": "۵",
        "title": "حالت دست: اورن مومتونگ آن ماکی",
        "stance": "حالت پا: اورن دیت کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ]
      },
      {
        "count": "۶",
        "title": "حالت دست: اورن سون نال ماکی",
        "stance": "حالت پا: اورن دیت کوبی سوگی",
        "links": [
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          },
          {
            "label": "سون نال ماکی",
            "href": "/techniques/maki/sonnal-maki"
          }
        ]
      },
      {
        "count": "۷",
        "title": "حالت دست: ون هان سون نال پاکات اوپو چیگی",
        "stance": "حالت پا: گودوپ یوپ چاگی و ون آپ کوبی سوگی",
        "links": [
          {
            "label": "هان سون نال پاکات اوپو چیگی",
            "href": "/techniques/jirugi/sonnal-bakkat-chigi"
          },
          {
            "label": "گودوپ یوپ چاگی",
            "href": "/techniques/chagi/geodeup-yeop-chagi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "یوپ چاگی",
            "href": "/techniques/chagi/yeop-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/sonnal-bakkat-chigi",
          "/techniques/chagi/geodeup-yeop-chagi"
        ]
      },
      {
        "count": "۸",
        "title": "حالت دست: اورن مومتونگ بارو جیروگی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ]
      },
      {
        "count": "۹",
        "title": "حالت دست: ون مومتونگ آن ماکی",
        "stance": "حالت پا: ون دیت کوبی سوگی",
        "links": [
          {
            "label": "مومتونگ آن ماکی",
            "href": "/techniques/maki/momtong-an-maki"
          },
          {
            "label": "دیت کوبی سوگی",
            "href": "/techniques/seogi/dwit-kubi-seogi"
          }
        ]
      },
      {
        "count": "۰",
        "title": "حالت دست: ون سون نال نریو ماکی و اورن آگی سون کال چیبی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "سون نال نریو ماکی",
            "href": "/techniques/maki/sonnal-naeryeo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "آگی سون کال چیبی",
            "href": "/techniques/jirugi/kaljaebi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/sonnal-naeryeo-maki",
          "/techniques/jirugi/kaljaebi"
        ]
      },
      {
        "count": "۲۰",
        "title": "حالت دست: اورن سون نال نریو ماکی و ون آگی سون کال چیبی",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "سون نال نریو ماکی",
            "href": "/techniques/maki/sonnal-naeryeo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "آگی سون کال چیبی",
            "href": "/techniques/jirugi/kaljaebi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/sonnal-naeryeo-maki",
          "/techniques/jirugi/kaljaebi"
        ]
      },
      {
        "count": "۲۲",
        "title": "حالت دست: ون سون نال نریو ماکی و اورن آگی سون کال چیبی و کی هاپ",
        "stance": "حالت پا: ون آپ چاگی و ون آپ کوبی سوگی",
        "links": [
          {
            "label": "سون نال نریو ماکی",
            "href": "/techniques/maki/sonnal-naeryeo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "آگی سون کال چیبی",
            "href": "/techniques/jirugi/kaljaebi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/sonnal-naeryeo-maki",
          "/techniques/jirugi/kaljaebi"
        ]
      },
      {
        "count": "۲۳",
        "title": "حالت دست: موروپ کوکی",
        "stance": "حالت پا: اورن آپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "موروپ کوکی",
            "href": "/techniques/jirugi/mureup-nulleo-kkeokgi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/mureup-nulleo-kkeokgi"
        ]
      },
      {
        "count": "۲۴",
        "title": "حالت دست: آن پال موک مومتونگ هیچو ماکی",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "آن پال موک مومتونگ هیچو ماکی",
            "href": "/techniques/maki/anpalmok-hecheo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/anpalmok-hecheo-maki"
        ]
      },
      {
        "count": "۲۵",
        "title": "حالت دست: موروپ کوکی",
        "stance": "حالت پا: ون آپ چاگی و ون آپ کوبی سوگی",
        "links": [
          {
            "label": "موروپ کوکی",
            "href": "/techniques/jirugi/mureup-nulleo-kkeokgi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "آپ چاگی",
            "href": "/techniques/chagi/ap-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/mureup-nulleo-kkeokgi"
        ]
      },
      {
        "count": "۲۶",
        "title": "حالت دست: آن پال موک مومتونگ هیچو ماکی",
        "stance": "حالت پا: ون آپ سوگی",
        "links": [
          {
            "label": "آن پال موک مومتونگ هیچو ماکی",
            "href": "/techniques/maki/anpalmok-hecheo-maki"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/anpalmok-hecheo-maki"
        ]
      },
      {
        "count": "۲۷",
        "title": "حالت دست: ون هان سون نال مومتونگ یوپ ماکی",
        "stance": "حالت پا: جوجوم سوگی",
        "links": [
          {
            "label": "هان سون نال مومتونگ یوپ ماکی",
            "href": "/techniques/maki/hansonnal-momtong-yeop-maki"
          },
          {
            "label": "جوجوم سوگی",
            "href": "/techniques/seogi/juchum-seogi"
          }
        ]
      },
      {
        "count": "۲۸",
        "title": "حالت دست: اورن پیوجوک جیروگی",
        "stance": "حالت پا: جوجوم سوگی",
        "links": [
          {
            "label": "پیوجوک جیروگی",
            "href": "/techniques/jirugi/pyojeok-jirugi"
          },
          {
            "label": "جوجوم سوگی",
            "href": "/techniques/seogi/juchum-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/pyojeok-jirugi"
        ]
      },
      {
        "count": "۲۹",
        "title": "حالت دست: ون پیون سون کوت آره چچو جیروگی",
        "stance": "حالت پا: ون یوپ چاگی و اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "پیون سون کوت آره چچو جیروگی",
            "href": "/techniques/jirugi/pyeonsonkkeut-jeocheo-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "یوپ چاگی",
            "href": "/techniques/chagi/yeop-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/pyeonsonkkeut-jeocheo-jirugi"
        ]
      },
      {
        "count": "۲۰",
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
        "count": "۳۰",
        "title": "حالت دست: ون باتانگ سون نولو ماکی و اورن پالکوپ یوپ چیگی",
        "stance": "حالت پا: ون آپ سوگی و جوجوم سوگی",
        "links": [
          {
            "label": "باتانگ سون نولو ماکی",
            "href": "/techniques/maki/batangson-nulleo-maki"
          },
          {
            "label": "پالکوپ یوپ چیگی",
            "href": "/techniques/jirugi/palgup-yeop-chigi"
          },
          {
            "label": "جوجوم سوگی",
            "href": "/techniques/seogi/juchum-seogi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/batangson-nulleo-maki",
          "/techniques/jirugi/palgup-yeop-chigi"
        ]
      },
      {
        "count": "۳۲",
        "title": "حالت دست: اورن هان سون نال مومتونگ یوپ ماکی",
        "stance": "حالت پا: جوجوم سوگی",
        "links": [
          {
            "label": "هان سون نال مومتونگ یوپ ماکی",
            "href": "/techniques/maki/hansonnal-momtong-yeop-maki"
          },
          {
            "label": "جوجوم سوگی",
            "href": "/techniques/seogi/juchum-seogi"
          }
        ]
      },
      {
        "count": "۳۳",
        "title": "حالت دست: ون پیوجوک جیروگی",
        "stance": "حالت پا: جوجوم سوگی",
        "links": [
          {
            "label": "پیوجوک جیروگی",
            "href": "/techniques/jirugi/pyojeok-jirugi"
          },
          {
            "label": "جوجوم سوگی",
            "href": "/techniques/seogi/juchum-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/pyojeok-jirugi"
        ]
      },
      {
        "count": "۳۴",
        "title": "حالت دست: اورن پیون سون کوت آره چچو جیروگی",
        "stance": "حالت پا: اورن یوپ چاگی و ون آپ کوبی سوگی",
        "links": [
          {
            "label": "پیون سون کوت آره چچو جیروگی",
            "href": "/techniques/jirugi/pyeonsonkkeut-jeocheo-jirugi"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "یوپ چاگی",
            "href": "/techniques/chagi/yeop-chagi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/pyeonsonkkeut-jeocheo-jirugi"
        ]
      },
      {
        "count": "۳۵",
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
        "count": "۳۶",
        "title": "حالت دست: اورن باتانگ سون نولو ماکی و ون پالکوپ یوپ چیگی",
        "stance": "حالت پا: اورن آپ سوگی و جوجوم سوگی",
        "links": [
          {
            "label": "باتانگ سون نولو ماکی",
            "href": "/techniques/maki/batangson-nulleo-maki"
          },
          {
            "label": "پالکوپ یوپ چیگی",
            "href": "/techniques/jirugi/palgup-yeop-chigi"
          },
          {
            "label": "جوجوم سوگی",
            "href": "/techniques/seogi/juchum-seogi"
          },
          {
            "label": "آپ سوگی",
            "href": "/techniques/seogi/ap-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/maki/batangson-nulleo-maki",
          "/techniques/jirugi/palgup-yeop-chigi"
        ]
      },
      {
        "count": "۳۷",
        "title": "حالت دست: مه جوموک آره پیوجوک چیگی",
        "stance": "حالت پا: موا سوگی",
        "links": [
          {
            "label": "مه جوموک آره پیوجوک چیگی",
            "href": "/techniques/jirugi/mejumeok-naeryeo-pyojeok-chigi"
          },
          {
            "label": "موا سوگی",
            "href": "/techniques/seogi/moa-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/mejumeok-naeryeo-pyojeok-chigi"
        ]
      },
      {
        "count": "۳۸",
        "title": "حالت دست: ون هان سون نال پاکات اوپو چیگی و ون سون نال نریو ماکی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "هان سون نال پاکات اوپو چیگی",
            "href": "/techniques/jirugi/sonnal-bakkat-chigi"
          },
          {
            "label": "سون نال نریو ماکی",
            "href": "/techniques/maki/sonnal-naeryeo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/sonnal-bakkat-chigi",
          "/techniques/maki/sonnal-naeryeo-maki"
        ]
      },
      {
        "count": "۳۹",
        "title": "حالت دست: اورن هان سون نال پاکات اوپو چیگی و اورن سون نال نریو ماکی",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "هان سون نال پاکات اوپو چیگی",
            "href": "/techniques/jirugi/sonnal-bakkat-chigi"
          },
          {
            "label": "سون نال نریو ماکی",
            "href": "/techniques/maki/sonnal-naeryeo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/sonnal-bakkat-chigi",
          "/techniques/maki/sonnal-naeryeo-maki"
        ]
      },
      {
        "count": "۳۰",
        "title": "حالت دست: ون هان سون نال پاکات اوپو چیگی و ون سون نال نریو ماکی",
        "stance": "حالت پا: ون آپ کوبی سوگی",
        "links": [
          {
            "label": "هان سون نال پاکات اوپو چیگی",
            "href": "/techniques/jirugi/sonnal-bakkat-chigi"
          },
          {
            "label": "سون نال نریو ماکی",
            "href": "/techniques/maki/sonnal-naeryeo-maki"
          },
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/sonnal-bakkat-chigi",
          "/techniques/maki/sonnal-naeryeo-maki"
        ]
      },
      {
        "count": "۴۰",
        "title": "حالت دست: اورن آگی سون کال چیبی و کی هاپ",
        "stance": "حالت پا: اورن آپ کوبی سوگی",
        "links": [
          {
            "label": "آپ کوبی سوگی",
            "href": "/techniques/seogi/ap-kubi-seogi"
          },
          {
            "label": "آگی سون کال چیبی",
            "href": "/techniques/jirugi/kaljaebi"
          }
        ],
        "isNew": true,
        "newLinks": [
          "/techniques/jirugi/kaljaebi"
        ]
      }
    ],
    "movementsSource": "معنای نام کوریو و جای این فرم در مسیر دان بر پایه توضیح رسمی کوکی وون نوشته شده و دقت حرکت های پایه و ارائه اجرا با معیارهای قوانین مسابقات پومسه ورلد تکواندو سنجیده می شود. در این فرم تونگ میلگی جونبی سوگی، گودوپ یوپ چاگی، هان سون نال پاکات اوپو چیگی، سون نال نریو ماکی، آگی سون کال چیبی، موروپ کوکی، آن پال موک مومتونگ هیچو ماکی، پیوجوک جیروگی، پیون سون کوت آره چچو جیروگی، باتانگ سون نولو ماکی، پالکوپ یوپ چیگی و مه جوموک آره پیوجوک چیگی فن های تازه هستند."
  }
},
};
