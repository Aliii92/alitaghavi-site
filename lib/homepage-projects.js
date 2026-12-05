export function localizeHomepageProjectCard(project, locale = "en") {
  if (locale !== "fa") {
    return {
      ...project,
      brand: project.brand || project.developer,
      features: Array.isArray(project.features) ? project.features : []
    };
  }

  const projectTranslations = {
    "the-rings": {
      brand: "PMR Property",
      description:
        "دوبلکس و پنت‌هاوس‌های فوق‌لوکس کنار کانال آبی دبی در جمیرا: ۵ تا ۶ خوابه، حدود ۹٬۹۰۰ تا ۱۵٬۱۰۰ فوت مربع. در حال ساخت.",
      features: ["کنار کانال آبی دبی", "واحدهای بسیار محدود", "دوبلکس و پنت‌هاوس"]
    },
    "the-peninsula-dubai-residences": {
      brand: "H&H",
      description:
        "رزیدنس‌های برند The Peninsula، ساخت H&H در لامر جمیرا: آپارتمان و پنت‌هاوس ۱ تا ۵ خوابه، حدود ۹۴۰ تا ۸٬۴۵۰ فوت مربع. در حال ساخت؛ قیمت با درخواست.",
      features: ["برند هتلی The Peninsula", "ساحل لامر، جمیرا", "خدمات هتلی"]
    },
    "vela-dorchester-collection": {
      brand: "امنیات",
      description:
        "رزیدنس‌های Dorchester Collection ساخت امنیات کنار کانال آبی دبی: آپارتمان ۳ تا ۴ خوابه، حدود ۶٬۴۰۰ تا ۷٬۴۰۰ فوت مربع. تحویل برنامه‌ریزی‌شده سه‌ماهه‌ی چهارم ۲۰۲۶.",
      features: ["برند Dorchester Collection", "کنار کانال", "نزدیک به تحویل"]
    },
    "jumeirah-asora-bay": {
      brand: "مراس",
      description:
        "عمارت‌های ساحلی با برند جمیرا، ساخت مراس در لامر: ویلاهای حدود ۲۷٬۰۰۰ فوت مربع. تحویل برنامه‌ریزی‌شده ۲۰۲۸.",
      features: ["برند جمیرا", "ساحل خصوصی", "تعداد بسیار محدود"]
    },
    "alba-residences": {
      brand: "امنیات",
      description:
        "رزیدنس‌های ساحلی امنیات در پالم جمیرا: آپارتمان و دوبلکس ۲ تا ۴ خوابه، حدود ۱٬۵۰۰ تا ۷٬۱۰۰ فوت مربع. در حال ساخت، تحویل برنامه‌ریزی‌شده سه‌ماهه‌ی سوم ۲۰۲۸.",
      features: ["توسعه‌یافته توسط امنیات", "طراحی فوق پریمیوم", "مجموعه‌ای محدود"]
    },
    "armani-beach-residences": {
      brand: "آرادا",
      description:
        "رزیدنس‌های ساحلی با طراحی جورجیو آرمانی، ساخت آرادا در پالم جمیرا: آپارتمان و پنت‌هاوس ۲ تا ۵ خوابه. تحویل برنامه‌ریزی‌شده دسامبر ۲۰۲۶.",
      features: ["فضاهای داخلی برندد", "موقعیت ساحلی", "جایگاه فوق‌لوکس"]
    },
    eywa: {
      brand: "R.Evolution",
      description:
        "رزیدنس‌های سلامت‌محور کنار کانال دبی در بیزینس بی: آپارتمان ۲ تا ۵ خوابه، حدود ۳٬۰۰۰ تا ۸٬۹۰۰ فوت مربع. در حال ساخت.",
      features: ["مفهوم سلامت‌محور", "چشم‌انداز کانال و خط آسمان شهر", "محصولی متمایز و منحصربه‌فرد"]
    }
  };

  const translated = projectTranslations[project.id] || {};

  return {
    ...project,
    brand: translated.brand || project.brand || project.developer,
    description: translated.description || project.description,
    features: translated.features || (Array.isArray(project.features) ? project.features : [])
  };
}
