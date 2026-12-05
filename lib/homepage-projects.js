export function localizeHomepageProjectCard(project, locale = "en") {
  if (locale !== "fa") {
    return {
      ...project,
      brand: project.brand || project.developer,
      features: Array.isArray(project.features) ? project.features : []
    };
  }

  const projectTranslations = {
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
