// Editorial area insights (EN + FA). Figures are dated and sourced; refresh each quarter.
// Merged into prime_areas rows by slug, because the DB table stores only name/image/visibility.

export const AREA_INSIGHTS_AS_OF = "December 2026";

const sourcesEn = (items) => `<h2>Sources</h2><ul>${items.map((s) => `<li>${s}</li>`).join("")}</ul>`;
const sourcesFa = (items) => `<h2>منابع</h2><ul>${items.map((s) => `<li>${s}</li>`).join("")}</ul>`;

const UBS_EN = "UBS Global Real Estate Bubble Index 2026 (September 2026)";
const UBS_FA = "UBS Global Real Estate Bubble Index 2026 (سپتامبر ۲۰۲۶)";

export const areaInsights = {
  "palm-jumeirah": {
    area_name: "Palm Jumeirah",
    aliases: ["Palm Jumeirah"],
    en: {
      short_title: "Dubai's most liquid trophy address",
      guide: [
        { title: "Home types", items: ["Frond villas with private beach (Signature, Garden Homes, Canal Cove)", "Shoreline and Golden Mile apartments on the trunk", "Branded residences on the Crescent and Palm West Beach (One&Only, Atlantis The Royal, FIVE, W, Six Senses)"] },
        { title: "Beaches & leisure", items: ["Private beaches on the fronds and in most Crescent towers", "Palm West Beach clubs and the Crescent boardwalk", "Atlantis The Palm, Aquaventure and The View at The Palm"] },
        { title: "Dining & shopping", items: ["Nakheel Mall and The Pointe on the waterfront", "Hotel restaurants along the Crescent", "Everyday shops and cafés on the trunk"] },
        { title: "Getting around", items: ["Palm Monorail from the Gateway to Atlantis", "Dubai Marina about 10-15 minutes by car", "Downtown about 25 minutes, DXB about 30-40 minutes"] },
        { title: "Family & schools", items: ["Calm, gated frond streets with beach access", "Most schools are a short drive off-island (Al Sufouh, Al Barsha, Dubai Hills)", "Plenty of resort pools, beach and water sports for children"] },
        { title: "Best suited for", items: ["Families who want a beach home", "Second-home owners who want lock-and-leave with hotel services", "Long-term buyers who value a globally recognised address"] }
      ],
      hero_title: "Palm Jumeirah Area Insight",
      excerpt: "The most consistent address in Dubai's $10M+ market. Villa values are still rising; apartment prices have cooled in 2026, which is where negotiation room sits today.",
      bullet_points: ["≈21% of Dubai's $10M+ sales in 2026 YTD", "Villas: ≈AED 8,350/sq ft in H1 2026", "Apartments: softer pricing in Q3 2026", "Villa gross yield ≈4.5%"],
      lifestyle_text: "Beach access, branded residences and resort-style living on a fixed, finite island. Frond villas suit families who want a private beach; the Crescent and Golden Mile suit buyers who want hotel-grade services and a lock-and-leave home.",
      investment_analysis: "The Palm behaves like two markets. Waterfront villas are scarce and keep repricing upward. Apartments are where 2026's slowdown shows, so today's opportunities are mostly well-priced resale apartments with a clear comparison to recent transactions.",
      content_body: `<h2>Where the market stands</h2>
<p>Palm Jumeirah remains the single most important address in Dubai's ultra-prime segment. Cushman &amp; Wakefield Core puts it at roughly 21% of all $10M+ residential sales in 2026 to date, ahead of Dubai Hills Estate and Palm Jebel Ali.</p>
<p>Villa values have kept climbing: H1 2026 resale transactions averaged around AED 8,350 per sq ft, close to 29% higher than a year earlier. Gross rental yield on villas sits around 4.5% - this is a capital-preservation and lifestyle asset, not a yield play.</p>
<h2>What changed in 2026</h2>
<p>Apartments cooled. In Q3 2026, Palm Jumeirah transaction volumes fell about 29% year-on-year and average transacted price per sq ft eased about 5%. Across Dubai's prime areas, ready-property volumes were down around 19% with prices about 9% lower. For buyers, that means real negotiation room on resale apartments for the first time since 2022.</p>
<h2>How I would approach it</h2>
<ul><li>Villas: buy for the long term; frond position, beach width and orientation drive value more than finish.</li>
<li>Apartments: compare every asking price to the last 6-12 months of transactions in the same building before making an offer.</li>
<li>Branded residences: check service charges and rental rules before assuming hotel-pool income.</li></ul>
<p>Ask me for the recent-transaction comparison on any Palm building before you decide.</p>
${sourcesEn(["Cushman &amp; Wakefield Core, via Khaleej Times (2026)", "Metropolitan Premium Properties, Palm Jumeirah Villas Q1 and H1 2026 Resale Reports", UBS_EN])}`
    },
    fa: {
      short_title: "معتبرترین و نقدشونده‌ترین آدرس لوکس دبی",
      guide: [
        { title: "نوع املاک", items: ["ویلاهای فروند با ساحل خصوصی (Signature، Garden Homes، Canal Cove)", "آپارتمان‌های Shoreline و Golden Mile روی تنه‌ی پالم", "رزیدنس‌های برند روی کرسنت و پالم وست بیچ (One&Only، Atlantis The Royal، FIVE، W، Six Senses)"] },
        { title: "ساحل و تفریح", items: ["ساحل خصوصی در فروندها و بیشتر برج‌های کرسنت", "بیچ‌کلاب‌های پالم وست بیچ و پیاده‌روی ساحلی کرسنت", "آتلانتیس، پارک آبی Aquaventure و The View at The Palm"] },
        { title: "رستوران و خرید", items: ["نخیل مال و The Pointe کنار آب", "رستوران‌های هتل‌های کرسنت", "فروشگاه‌ها و کافه‌های روزمره روی تنه‌ی پالم"] },
        { title: "رفت‌وآمد", items: ["مونوریل پالم از Gateway تا آتلانتیس", "دبی مارینا حدود ۱۰ تا ۱۵ دقیقه با ماشین", "داون‌تاون حدود ۲۵ دقیقه، فرودگاه DXB حدود ۳۰ تا ۴۰ دقیقه"] },
        { title: "خانواده و مدرسه", items: ["خیابان‌های آرام و دربسته‌ی فروندها با دسترسی به ساحل", "بیشتر مدرسه‌ها با فاصله‌ی کوتاه بیرون از جزیره‌اند (صفوح، البرشا، دبی هیلز)", "استخر، ساحل و ورزش‌های آبی فراوان برای بچه‌ها"] },
        { title: "مناسب برای", items: ["خانواده‌هایی که خانه‌ی ساحلی می‌خواهند", "خانه‌ی دوم با خدمات هتلی و بدون دردسر نگهداری", "خریداران بلندمدتی که آدرس شناخته‌شده‌ی جهانی برایشان مهم است"] }
      ],
      hero_title: "تحلیل منطقه پالم جمیرا",
      excerpt: "باثبات‌ترین آدرس در بازار املاک بالای ۱۰ میلیون دلار دبی. ارزش ویلاها هنوز رو به رشد است، اما قیمت آپارتمان‌ها در ۲۰۲۶ آرام‌تر شده و فضای مذاکره همین‌جاست.",
      bullet_points: ["حدود ۲۱٪ معاملات بالای ۱۰ میلیون دلار دبی در ۲۰۲۶", "ویلاها: حدود ۸٬۳۵۰ درهم هر فوت مربع در نیمه اول ۲۰۲۶", "آپارتمان‌ها: قیمت نرم‌تر در فصل سوم ۲۰۲۶", "بازده اجاره ناخالص ویلا حدود ۴.۵٪"],
      lifestyle_text: "دسترسی به ساحل، رزیدنس‌های برند و زندگی به سبک ریزورت روی جزیره‌ای با زمین محدود. ویلاهای فروند برای خانواده‌هایی است که ساحل خصوصی می‌خواهند؛ کرسنت و گلدن مایل برای کسانی که خدمات هتلی و خانه‌ای بی‌دردسر می‌خواهند.",
      investment_analysis: "پالم مثل دو بازار جداست. ویلاهای ساحلی کمیاب‌اند و قیمتشان همچنان بالا می‌رود. کندی ۲۰۲۶ بیشتر در آپارتمان‌ها دیده می‌شود؛ پس فرصت‌های امروز عمدتاً آپارتمان‌های ریسل با قیمت منطقی و مقایسه‌ی روشن با معاملات اخیر است.",
      content_body: `<h2>وضعیت فعلی بازار</h2>
<p>پالم جمیرا همچنان مهم‌ترین آدرس بازار فوق‌لوکس دبی است. طبق Cushman &amp; Wakefield Core، حدود ۲۱٪ از کل معاملات مسکونی بالای ۱۰ میلیون دلار در ۲۰۲۶ در پالم ثبت شده؛ جلوتر از دبی هیلز و پالم جبل علی.</p>
<p>ارزش ویلاها همچنان رشد کرده: میانگین معاملات ریسل ویلا در نیمه اول ۲۰۲۶ حدود ۸٬۳۵۰ درهم هر فوت مربع بوده، نزدیک ۲۹٪ بالاتر از سال قبل. بازده اجاره ناخالص ویلاها حدود ۴.۵٪ است؛ یعنی این دارایی برای حفظ سرمایه و سبک زندگی است، نه درآمد اجاره.</p>
<h2>تغییرات ۲۰۲۶</h2>
<p>آپارتمان‌ها آرام شدند. در فصل سوم ۲۰۲۶ حجم معاملات پالم حدود ۲۹٪ نسبت به سال قبل کم شد و میانگین قیمت هر فوت مربع حدود ۵٪ پایین آمد. در کل مناطق لوکس دبی هم حجم معاملات آماده حدود ۱۹٪ و قیمت‌ها حدود ۹٪ کمتر شد. برای خریدار یعنی برای اولین بار از ۲۰۲۲، روی آپارتمان‌های ریسل فضای واقعی مذاکره وجود دارد.</p>
<h2>رویکرد پیشنهادی من</h2>
<ul><li>ویلا: برای بلندمدت بخرید؛ موقعیت فروند، عرض ساحل و جهت ملک بیشتر از دکوراسیون ارزش می‌سازد.</li>
<li>آپارتمان: قبل از پیشنهاد، قیمت را با معاملات ۶ تا ۱۲ ماه اخیر همان ساختمان مقایسه کنید.</li>
<li>رزیدنس‌های برند: هزینه شارژ و قوانین اجاره را قبل از حساب کردن درآمد بررسی کنید.</li></ul>
<p>برای هر ساختمان در پالم، مقایسه‌ی معاملات اخیر را از من بخواهید.</p>
${sourcesFa(["Cushman &amp; Wakefield Core، به نقل از Khaleej Times (۲۰۲۶)", "Metropolitan Premium Properties، گزارش ریسل ویلاهای پالم جمیرا، فصل اول و نیمه اول ۲۰۲۶", UBS_FA])}`
    }
  },
  downtown: {
    area_name: "Downtown",
    aliases: ["Downtown", "Downtown Dubai"],
    en: {
      short_title: "Central Dubai, priced for rental demand",
      guide: [
        { title: "Home types", items: ["Apartments in towers such as Burj Khalifa, The Address Residences, Burj Vista, Opera Grand and Act One Act Two", "Low-rise Old Town apartments around Souk Al Bahar", "Penthouses with Burj Khalifa and fountain views"] },
        { title: "What's on your doorstep", items: ["Burj Khalifa, The Dubai Fountain and Dubai Opera", "Dubai Mall: shopping, aquarium, ice rink and cinemas", "The Boulevard, Burj Park and Souk Al Bahar"] },
        { title: "Dining & nightlife", items: ["Hundreds of restaurants within walking distance", "Hotel bars and fountain-view terraces", "Cafés along the Boulevard"] },
        { title: "Getting around", items: ["Burj Khalifa/Dubai Mall Metro station (Red Line)", "DIFC and Business Bay next door", "DXB about 15 minutes by car"] },
        { title: "Family & schools", items: ["Walkable, lively streets and parks", "Limited school choice inside Downtown; most families drive 10-20 minutes (Al Quoz, Dubai Hills, Jumeirah)", "Busier and more urban than villa communities"] },
        { title: "Best suited for", items: ["Professionals who want a central city home", "Investors seeking steady rental demand", "Buyers who want a landmark view and a liquid resale market"] }
      ],
      hero_title: "Downtown Dubai Area Insight",
      excerpt: "Dubai's flagship city district, with one of the deepest rental pools in the market. Prices have been flat to slightly lower in 2026, while gross yields hold around 6%.",
      bullet_points: ["Ready apartments ≈AED 2,720/sq ft (H1 2026)", "Gross rental yield ≈6%", "Prices broadly flat year-on-year", "Off-plan sales down sharply in 2026"],
      lifestyle_text: "Burj Khalifa, Dubai Mall, Dubai Opera and the Boulevard within walking distance. It suits buyers who want a central, walkable city home and investors who want reliable tenant demand from professionals and short-stay visitors.",
      investment_analysis: "Downtown is a rental-income and liquidity market more than a growth story. Entry prices have held while yields stay near 6%, but service charges are among the highest in Dubai, so net yield and building choice matter more than the address alone.",
      content_body: `<h2>Where the market stands</h2>
<p>Ready apartments in Downtown Dubai traded at an average of roughly AED 2,720 per sq ft in H1 2026, about 1% below the same period of 2025. In other words, pricing has stabilised after the 2022-2025 run-up rather than corrected.</p>
<p>Rental demand remains the area's strength: gross yields were close to 6% in H1 2026, among the best for a prime district. Off-plan activity slowed far more - off-plan transactions in Downtown roughly halved in H1 2026.</p>
<h2>The wider picture</h2>
<p>UBS's 2026 Global Real Estate Bubble Index keeps Dubai in "elevated" risk territory (score 1.16, fourth of 23 cities). Real prices rose only about 0.4% in the year to Q2 2026 while real rents fell around 4%. UBS still sees a broad correction as unlikely, and notes that buying remains attractive versus renting in Dubai.</p>
<h2>How I would approach it</h2>
<ul><li>Underwrite net yield, not gross: service charges in prime towers are high.</li>
<li>Burj Khalifa and fountain views hold value best; compare view premiums floor by floor.</li>
<li>For off-plan in Downtown, compare the price with ready stock nearby - the premium is significant.</li></ul>
<p>Ask me for a building-level comparison before you commit.</p>
${sourcesEn(["Metropolitan Premium Properties, Downtown Dubai Apartments H1 2026 Resale Report", UBS_EN])}`
    },
    fa: {
      short_title: "قلب دبی، با تقاضای اجاره‌ی قوی",
      guide: [
        { title: "نوع املاک", items: ["آپارتمان در برج‌هایی مثل برج خلیفه، Address Residences، Burj Vista، Opera Grand و Act One Act Two", "آپارتمان‌های کم‌ارتفاع Old Town اطراف سوق البحر", "پنت‌هاوس با ویوی برج خلیفه و فواره"] },
        { title: "دقیقاً کنار خانه", items: ["برج خلیفه، فواره‌ی دبی و دبی اپرا", "دبی مال: خرید، آکواریوم، پیست یخ و سینما", "بلوار، برج پارک و سوق البحر"] },
        { title: "رستوران و تفریح شبانه", items: ["صدها رستوران در فاصله‌ی پیاده", "بارها و تراس‌های هتل با ویوی فواره", "کافه‌های بلوار"] },
        { title: "رفت‌وآمد", items: ["ایستگاه مترو برج خلیفه/دبی مال (خط قرمز)", "DIFC و بیزنس بی در همسایگی", "فرودگاه DXB حدود ۱۵ دقیقه با ماشین"] },
        { title: "خانواده و مدرسه", items: ["خیابان‌ها و پارک‌های پیاده‌محور و پرجنب‌وجوش", "انتخاب مدرسه داخل داون‌تاون محدود است؛ بیشتر خانواده‌ها ۱۰ تا ۲۰ دقیقه رانندگی می‌کنند (القوز، دبی هیلز، جمیرا)", "شلوغ‌تر و شهری‌تر از جوامع ویلایی"] },
        { title: "مناسب برای", items: ["متخصصانی که خانه‌ای در مرکز شهر می‌خواهند", "سرمایه‌گذارانی که تقاضای اجاره‌ی پایدار می‌خواهند", "خریدارانی که ویوی شاخص و بازار فروش نقدشونده می‌خواهند"] }
      ],
      hero_title: "تحلیل منطقه داون‌تاون دبی",
      excerpt: "اصلی‌ترین منطقه‌ی شهری دبی با یکی از عمیق‌ترین بازارهای اجاره. قیمت‌ها در ۲۰۲۶ ثابت یا کمی پایین‌تر بوده و بازده اجاره ناخالص حدود ۶٪ مانده است.",
      bullet_points: ["آپارتمان آماده حدود ۲٬۷۲۰ درهم هر فوت مربع (نیمه اول ۲۰۲۶)", "بازده اجاره ناخالص حدود ۶٪", "قیمت تقریباً ثابت نسبت به سال قبل", "کاهش شدید فروش آف‌پلن در ۲۰۲۶"],
      lifestyle_text: "برج خلیفه، دبی مال، دبی اپرا و بلوار، همه در فاصله‌ی پیاده. مناسب خریدارانی که خانه‌ای مرکزی و پیاده‌محور می‌خواهند و سرمایه‌گذارانی که تقاضای مطمئن اجاره از متخصصان و مسافران کوتاه‌مدت می‌خواهند.",
      investment_analysis: "داون‌تاون بیشتر بازار درآمد اجاره و نقدشوندگی است تا رشد قیمت. قیمت ورود ثابت مانده و بازده نزدیک ۶٪ است، اما هزینه‌ی شارژ ساختمان‌ها جزو بالاترین‌های دبی است؛ پس بازده خالص و انتخاب ساختمان از خود آدرس مهم‌تر است.",
      content_body: `<h2>وضعیت فعلی بازار</h2>
<p>آپارتمان‌های آماده در داون‌تاون در نیمه اول ۲۰۲۶ به‌طور میانگین حدود ۲٬۷۲۰ درهم هر فوت مربع معامله شدند؛ حدود ۱٪ کمتر از همین دوره در ۲۰۲۵. یعنی بعد از رشد ۲۰۲۲ تا ۲۰۲۵، قیمت‌ها تثبیت شده‌اند، نه اینکه سقوط کرده باشند.</p>
<p>نقطه‌ی قوت منطقه همچنان اجاره است: بازده ناخالص در نیمه اول ۲۰۲۶ نزدیک ۶٪ بود که برای یک منطقه‌ی لوکس عالی است. بازار آف‌پلن خیلی بیشتر کند شد و تعداد معاملات آف‌پلن داون‌تاون تقریباً نصف شد.</p>
<h2>تصویر کلی</h2>
<p>شاخص حباب مسکن UBS در ۲۰۲۶ دبی را همچنان در محدوده‌ی «ریسک بالا» (elevated) نگه داشته است (امتیاز ۱.۱۶، رتبه‌ی چهارم از ۲۳ شهر). قیمت واقعی در سال منتهی به فصل دوم ۲۰۲۶ فقط حدود ۰.۴٪ رشد کرد و اجاره‌ی واقعی حدود ۴٪ کم شد. با این حال UBS اصلاح گسترده را بعید می‌داند و می‌گوید خرید در دبی نسبت به اجاره همچنان جذاب است.</p>
<h2>رویکرد پیشنهادی من</h2>
<ul><li>بازده خالص را حساب کنید، نه ناخالص؛ شارژ برج‌های لوکس بالاست.</li>
<li>ویوی برج خلیفه و فواره بهتر از همه ارزش را حفظ می‌کند؛ اختلاف قیمت ویو را طبقه به طبقه مقایسه کنید.</li>
<li>برای آف‌پلن در داون‌تاون، قیمت را با ملک آماده‌ی اطراف مقایسه کنید؛ اختلاف قابل توجه است.</li></ul>
<p>قبل از تصمیم، مقایسه‌ی ساختمان به ساختمان را از من بخواهید.</p>
${sourcesFa(["Metropolitan Premium Properties، گزارش ریسل آپارتمان‌های داون‌تاون دبی، نیمه اول ۲۰۲۶", UBS_FA])}`
    }
  },
  bluewaters: {
    area_name: "Bluewaters",
    aliases: ["Bluewaters", "Bluewaters Residence", "Bluewaters Residences", "Bluewaters Island"],
    en: {
      short_title: "Island living with limited supply",
      guide: [
        { title: "Home types", items: ["Bluewaters Residences: ten mid-rise buildings with 1-4 bedroom apartments, penthouses and a few townhouses", "Bluewaters Bay: newer off-plan buildings by Meraas", "Most homes face the sea, JBR or Ain Dubai"] },
        { title: "Beaches & leisure", items: ["Beach and waterfront promenade around the island", "Ain Dubai, the giant observation wheel", "Resort hotels with beach clubs and spas"] },
        { title: "Dining & shopping", items: ["Restaurants and cafés along the island's walkways", "The Beach and JBR Walk across the footbridge", "Dubai Marina Mall a few minutes away"] },
        { title: "Getting around", items: ["Pedestrian bridge to The Beach at JBR", "Road bridge to Sheikh Zayed Road", "Dubai Tram at JBR and Metro nearby; DXB about 30-40 minutes"] },
        { title: "Family & schools", items: ["Car-light, safe island streets", "Schools in Dubai Marina, Emirates Hills and Al Barsha within about 15-20 minutes", "Quieter than JBR, with the beach on your doorstep"] },
        { title: "Best suited for", items: ["Buyers who want a calm sea-view home next to Dubai Marina", "Investors who value scarcity and resale demand", "Second-home owners who want a walkable island lifestyle"] }
      ],
      hero_title: "Bluewaters Island Area Insight",
      excerpt: "A small, fully built island next to JBR with one of the highest prices per sq ft in Dubai. Supply is very limited, so values have held better than most of the market in 2026.",
      bullet_points: ["≈AED 5,090/sq ft (H1 2026)", "+3.7% year-on-year", "10 mid-rise residential buildings", "Very limited supply, by Meraas"],
      lifestyle_text: "A walkable island with sea and Ain Dubai views, a beach, restaurants and Caesars resort, connected to JBR by footbridge. It suits buyers who want a calm waterfront home a few minutes from Dubai Marina.",
      investment_analysis: "Bluewaters is a scarcity market: residential stock is limited to ten Bluewaters Residences buildings plus the newer Bluewaters Bay project, both by Meraas. Prices per sq ft kept rising modestly in 2026 while much of Dubai flattened. Units come up rarely, so pricing and timing matter more than in larger communities.",
      content_body: `<h2>Where the market stands</h2>
<p>Bluewaters apartments averaged roughly AED 5,090 per sq ft in H1 2026, about 3.7% higher year-on-year - a better result than Dubai's prime market overall, where prices were flat to lower.</p>
<p>The reason is supply. Bluewaters Residences is a set of ten mid-rise buildings by Meraas, with apartments, penthouses and a small number of townhouses. The only new supply is Meraas's Bluewaters Bay off-plan project, so the island will stay small.</p>
<h2>What to watch</h2>
<ul><li>Building and stack matter: full sea views and the Ain Dubai side trade at very different levels.</li>
<li>Few units come to market at once, so recent comparables can be months old; I check every price against the latest transactions in the same building.</li>
<li>Service charges are high, as on most branded and resort islands; factor them into net yield.</li></ul>
<p>Ask me which Bluewaters units are realistically priced right now.</p>
${sourcesEn(["Metropolitan Premium Properties, Bluewaters Island Apartments Q1 and H1 2026 Resale Reports", "Property Finder, Bluewaters area insights", UBS_EN])}`
    },
    fa: {
      short_title: "زندگی جزیره‌ای با عرضه‌ی محدود",
      guide: [
        { title: "نوع املاک", items: ["Bluewaters Residences: ده ساختمان میان‌مرتبه با آپارتمان ۱ تا ۴ خوابه، پنت‌هاوس و چند تاون‌هاوس", "Bluewaters Bay: ساختمان‌های جدید آف‌پلن مراس", "بیشتر واحدها رو به دریا، JBR یا عین دبی"] },
        { title: "ساحل و تفریح", items: ["ساحل و پیاده‌روی ساحلی دور جزیره", "عین دبی، چرخ‌فلک بزرگ تماشای شهر", "هتل‌های ریزورتی با بیچ‌کلاب و اسپا"] },
        { title: "رستوران و خرید", items: ["رستوران‌ها و کافه‌های مسیرهای پیاده‌ی جزیره", "The Beach و JBR Walk آن طرف پل عابر", "دبی مارینا مال چند دقیقه فاصله دارد"] },
        { title: "رفت‌وآمد", items: ["پل عابر پیاده به The Beach در JBR", "پل خودرو به شیخ زاید", "تراموای دبی در JBR و مترو در نزدیکی؛ فرودگاه DXB حدود ۳۰ تا ۴۰ دقیقه"] },
        { title: "خانواده و مدرسه", items: ["خیابان‌های امن و کم‌ترافیک جزیره", "مدرسه‌های دبی مارینا، امارات هیلز و البرشا در حدود ۱۵ تا ۲۰ دقیقه", "آرام‌تر از JBR، با ساحل جلوی خانه"] },
        { title: "مناسب برای", items: ["خریدارانی که خانه‌ی آرام با ویوی دریا کنار دبی مارینا می‌خواهند", "سرمایه‌گذارانی که کمیابی و تقاضای فروش برایشان مهم است", "خانه‌ی دوم با سبک زندگی جزیره‌ای و پیاده‌محور"] }
      ],
      hero_title: "تحلیل منطقه بلوواترز",
      excerpt: "جزیره‌ای کوچک و کامل‌ساخته کنار JBR با یکی از بالاترین قیمت‌های هر فوت مربع در دبی. عرضه بسیار محدود است و ارزش ملک‌ها در ۲۰۲۶ بهتر از بیشتر بازار حفظ شده.",
      bullet_points: ["حدود ۵٬۰۹۰ درهم هر فوت مربع (نیمه اول ۲۰۲۶)", "رشد ۳.۷٪ نسبت به سال قبل", "۱۰ ساختمان مسکونی میان‌مرتبه", "عرضه‌ی بسیار محدود، ساخت مراس"],
      lifestyle_text: "جزیره‌ای پیاده‌محور با ویوی دریا و عین دبی، ساحل، رستوران‌ها و ریزورت سزارز که با پل عابر به JBR وصل است. مناسب خریدارانی که خانه‌ای آرام کنار آب، چند دقیقه از دبی مارینا می‌خواهند.",
      investment_analysis: "بلوواترز بازار کمیابی است: موجودی مسکونی به ده ساختمان Bluewaters Residences و پروژه‌ی جدید Bluewaters Bay، هر دو از مراس، محدود است. در ۲۰۲۶ که بیشتر بازار دبی ثابت ماند، قیمت هر فوت مربع اینجا کمی بالا رفت. واحدها کم به بازار می‌آیند، پس قیمت و زمان خرید مهم‌تر از جوامع بزرگ است.",
      content_body: `<h2>وضعیت فعلی بازار</h2>
<p>آپارتمان‌های بلوواترز در نیمه اول ۲۰۲۶ به‌طور میانگین حدود ۵٬۰۹۰ درهم هر فوت مربع معامله شدند؛ حدود ۳.۷٪ بالاتر از سال قبل. این نتیجه از کل بازار لوکس دبی که ثابت یا کمی پایین‌تر بود بهتر است.</p>
<p>دلیلش عرضه است. Bluewaters Residences شامل ده ساختمان میان‌مرتبه از مراس است؛ آپارتمان، پنت‌هاوس و تعداد کمی تاون‌هاوس. تنها عرضه‌ی جدید پروژه‌ی آف‌پلن Bluewaters Bay از مراس است؛ پس جزیره کوچک باقی می‌ماند.</p>
<h2>نکات مهم</h2>
<ul><li>ساختمان و موقعیت واحد مهم است: ویوی کامل دریا و سمت عین دبی قیمت‌های خیلی متفاوتی دارند.</li>
<li>واحد کمی هم‌زمان به بازار می‌آید و آخرین معامله‌ی مشابه ممکن است چند ماه قبل باشد؛ من هر قیمت را با آخرین معاملات همان ساختمان می‌سنجم.</li>
<li>هزینه‌ی شارژ مثل بیشتر جزیره‌های ریزورتی بالاست؛ آن را در بازده خالص حساب کنید.</li></ul>
<p>بپرسید کدام واحدهای بلوواترز الان قیمت واقعی دارند.</p>
${sourcesFa(["Metropolitan Premium Properties، گزارش ریسل آپارتمان‌های بلوواترز، فصل اول و نیمه اول ۲۰۲۶", "Property Finder، اطلاعات منطقه بلوواترز", UBS_FA])}`
    }
  }
};

export function getAreaInsight(slug) {
  return areaInsights[slug] || null;
}
