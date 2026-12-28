export type Post = {
  id: string;
  type: "blog" | "news";
  title: string;
  titleEn: string;
  date: string;
  category: string;
  excerpt: string;
  body: string[];
  keywords: string;
  image: string;
  source?: { label: string; url: string };
};

// Protidin notun post ekhane add hobe (Blogs + News), cover image shoho. Newest first.
export const postsData: Post[] = [
{
  "id": "blog-2026-12-28-trimmer-paiki",
  "image": "/posts/blog-trimmer.svg",
  "type": "blog",
  "title": "নতুন বছরের আগে রিচার্জেবল ট্রিমার পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
  "titleEn": "Rechargeable trimmer wholesale buying guide Bangladesh online sellers",
  "date": "2026-12-28",
  "category": "Seller Guide",
  "excerpt": "নতুন বছরের আগে রিচার্জেবল ট্রিমারের চাহিদা বাড়ে। পাইকারি ট্রিমার কেনার আগে ব্যাটারি, ব্লেড আর ওয়ারেন্টি দেখুন।",
  "body": [
    "বছরের শেষ আর নতুন বছরের শুরুতে অনেকেই চুল-দাড়ি গুছিয়ে রাখতে চান — এই সময় রিচার্জেবল বিয়ার্ড ও হেয়ার ট্রিমারের চাহিদা বাড়ে। হালকা পণ্য, ভিডিওতে কাটিং আর চার্জিং সহজে দেখানো যায়, ক্যাশ অন ডেলিভারিতেও ভালো চলে। তাই অনলাইন সেলারদের জন্য ট্রিমার ভালো পাইকারি পণ্য হতে পারে।",
    "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
    "১. ব্যাটারি আর চার্জিং: একবার ফুল চার্জে কত মিনিট চলে, USB/Type-C চার্জিং কিনা — স্যাম্পল দিয়ে নিজে টেস্ট করুন। পেজে যা লিখবেন, পণ্যে ঠিক তাই থাকতে হবে, নাহলে রিটার্ন বাড়বে।",
    "২. ব্লেড আর কম্ব: ব্লেড ধারালো কিনা, কয়টা গাইড কম্ব সঙ্গে আছে, পরিষ্কার করার ব্রাশ আছে কিনা — কোটেশনে স্পষ্ট লিখে নিন।",
    "৩. ওয়ারেন্টি আর বদলি: ইলেকট্রনিক পণ্যে নষ্ট হওয়ার ঝুঁকি থাকে। নষ্ট পণ্য বদলির নিয়ম সাপ্লায়ারের সঙ্গে আগে ঠিক করে নিন। প্রথমে ছোট ব্যাচে টেস্ট করে, রিভিউ দেখে তারপর বড় স্টক নিন।",
    "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।"
  ],
  "keywords": "পাইকারি ট্রিমার, trimmer wholesale Bangladesh, rechargeable beard trimmer পাইকারি, wholesale Bangladesh"
},
{
  "id": "news-2026-12-28-import-export-registration",
  "image": "/posts/news-import-export-registration.svg",
  "type": "news",
  "title": "আমদানি-রপ্তানি ব্যবসায় রেজিস্ট্রেশন বাধ্যতামূলক হচ্ছে — খসড়া আদেশ প্রকাশ",
  "titleEn": "Bangladesh import export registration draft order 2026",
  "date": "2026-12-28",
  "category": "Market Update",
  "excerpt": "আমদানি-রপ্তানি রেজিস্ট্রেশন বাধ্যতামূলক করার খসড়া আদেশ প্রকাশ হয়েছে, মেয়াদ পাঁচ বছর প্রস্তাব।",
  "body": [
    "আমদানি-রপ্তানি ব্যবসায় জড়িত প্রতিষ্ঠানের জন্য রেজিস্ট্রেশন বাধ্যতামূলক করতে যাচ্ছে সরকার। বাণিজ্য মন্ত্রণালয় 'আমদানি-রপ্তানি রেজিস্ট্রেশন আদেশ, ২০২৬'-এর খসড়া তৈরি করেছে, যা রবিবার প্রকাশিত হয়েছে বলে প্রতিবেদনে বলা হয়েছে।",
    "খসড়া অনুযায়ী, বাংলাদেশে পণ্য বা সেবা আমদানি কিংবা বিদেশে রপ্তানি করা যেকোনো প্রতিষ্ঠানকে রেজিস্ট্রেশন করতে হবে। রেজিস্ট্রেশন দেবে আমদানি-রপ্তানি প্রধান নিয়ন্ত্রকের দপ্তর (CCI&E)। আদেশ কার্যকর হলে ২০২৩ সালের আগের রেজিস্ট্রেশন আদেশ বাতিল হবে। বিদেশি সাপ্লায়ার ও দেশি ক্রেতার মধ্যে মধ্যস্থতাকারী indentor-দের জন্যও আলাদা রেজিস্ট্রেশনের কথা খসড়ায় আছে।",
    "রেজিস্ট্রেশনের মেয়াদ হবে পাঁচ বছর, মেয়াদ শেষের আগে ফি দিয়ে নবায়ন করা যাবে, দেরি হলে বিলম্ব ফি লাগবে। ফি নির্ধারণ হবে আমদানির সম্ভাব্য সীমা অনুযায়ী সাতটি ক্যাটাগরিতে — যেমন ২৫ লাখ টাকা পর্যন্ত আমদানি সীমায় রেজিস্ট্রেশন ফি প্রস্তাব করা হয়েছে ১২,০০০ টাকা, নবায়ন ৭,০০০ টাকা। এটি এখনো খসড়া — চূড়ান্ত আদেশে ফি বা নিয়ম বদলাতে পারে, তাই চীনা/বিদেশি সাপ্লায়ার থেকে পণ্য আনা সেলারদের চূড়ান্ত প্রকাশের দিকে নজর রাখা উচিত।"
  ],
  "keywords": "আমদানি রপ্তানি রেজিস্ট্রেশন, import export registration Bangladesh, CCI&E, wholesale Bangladesh",
  "source": {
    "label": "Barlekha Today (27 December 2026)",
    "url": "https://barlekhatoday.com/en/news/bn-20261227-27541"
  }
},
  {
    "id": "blog-2026-12-27-power-bank-paiki",
    "image": "/posts/blog-power-bank.svg",
    "type": "blog",
    "title": "বছর-শেষের ভ্রমণে পাওয়ার ব্যাংক পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    "titleEn": "Power bank wholesale buying guide for year-end travel, online sellers Bangladesh",
    "date": "2026-12-27",
    "category": "Seller Guide",
    "excerpt": "ডিসেম্বরের শেষে ভ্রমণ বাড়ে, সঙ্গে বাড়ে পাওয়ার ব্যাংকের চাহিদা। পাইকারি পাওয়ার ব্যাংক (power bank wholesale Bangladesh) কেনার আগে আসল ক্যাপাসিটি, ফাস্ট চার্জিং আর ওয়ারেন্টি — এই ৩টা দেখুন।",
    "body": [
      "ডিসেম্বরের শেষে ভ্রমণ, গ্রামের বাড়ি যাওয়া আর লম্বা জার্নি বাড়ে — সঙ্গে বাড়ে পাওয়ার ব্যাংকের চাহিদা। হালকা পণ্য, ভিডিওতে চার্জিং স্পিড সহজে দেখানো যায়, আর ক্যাশ অন ডেলিভারিতে ভালো চলে। তাই অনলাইন সেলারদের জন্য পাওয়ার ব্যাংক এখন ভালো পাইকারি পণ্য হতে পারে।",
      "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
      "১. আসল ক্যাপাসিটি: বাক্সে 10000mAh লেখা থাকলেই হবে না — স্যাম্পল দিয়ে ফোন কয়বার ফুল চার্জ হয় টেস্ট করুন। পেজে যা লিখবেন, পণ্যে ঠিক তাই থাকতে হবে, নাহলে রিটার্ন বাড়বে।",
      "২. ফাস্ট চার্জিং আর পোর্ট: Type-C ইনপুট/আউটপুট আছে কিনা, কত ওয়াট ফাস্ট চার্জ সাপোর্ট করে — কোটেশনে স্পষ্ট লিখে নিন। কেবল সঙ্গে আছে কিনা তাও জেনে নিন।",
      "৩. ওয়ারেন্টি আর বদলি: ব্যাটারি পণ্যে নষ্ট হওয়ার ঝুঁকি থাকে। নষ্ট পণ্য বদলির নিয়ম সাপ্লায়ারের সঙ্গে আগে ঠিক করে নিন। প্রথমে ছোট ব্যাচে টেস্ট করে, রিভিউ দেখে তারপর বড় স্টক নিন।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।"
    ],
    "keywords": "পাইকারি পাওয়ার ব্যাংক, power bank wholesale Bangladesh, 10000mAh power bank পাইকারি, wholesale Bangladesh"
  },
  {
    "id": "news-2026-12-27-benapole-import-export-closed",
    "image": "/posts/news-benapole-closed.svg",
    "type": "news",
    "title": "বেনাপোলে ২৭–২৮ ডিসেম্বর আমদানি-রপ্তানি বন্ধ — ভারত থেকে পণ্য আনা সেলারদের সতর্কতা",
    "titleEn": "Benapole import export suspended 27-28 December 2026, warning for sellers importing from India",
    "date": "2026-12-27",
    "category": "Market Update",
    "excerpt": "বেনাপোল কাস্টমস হাউস দিয়ে ২৭ ও ২৮ ডিসেম্বর ২০২৬ আমদানি-রপ্তানি বন্ধ থাকবে বলে জানিয়েছে বেনাপোল সিঅ্যান্ডএফ এজেন্টস অ্যাসোসিয়েশন।",
    "body": [
      "বেনাপোল কাস্টমস হাউস দিয়ে ২৭ ও ২৮ ডিসেম্বর ২০২৬ আমদানি-রপ্তানি কার্যক্রম বন্ধ থাকবে বলে জানিয়েছে বেনাপোল সিঅ্যান্ডএফ এজেন্টস অ্যাসোসিয়েশন। ২৬ ডিসেম্বর এই ঘোষণা দেওয়া হয়, The Business Standard-এর প্রতিবেদনে বলা হয়েছে।",
      "অ্যাসোসিয়েশনের সাধারণ সম্পাদক মো. এমদাদুল হক লতা জানিয়েছেন, দেশের সার্বিক পরিস্থিতি বিবেচনায় দুই দিন সংশ্লিষ্ট কার্যক্রম বন্ধ থাকবে। পরিস্থিতি স্বাভাবিক হলে কাজ আবার শুরু হবে — অর্থাৎ বন্ধের সময় বাড়তেও পারে।",
      "যেসব অনলাইন সেলার ভারত থেকে সড়কপথে পণ্য আনেন, তাদের জন্য পরামর্শ: সাপ্লায়ারের কাছে ডেলিভারির নতুন তারিখ জেনে নিন, ক্রেতাদের আগেই জানান, আর এই দুই দিনের জন্য স্টক হাতে রাখুন। দাম বাড়বে কিনা প্রতিবেদনে কিছু বলা হয়নি — শুধু দুই দিনের বিরতি দেখে দাম নিয়ে সিদ্ধান্ত নেওয়া ঠিক হবে না।",
      "Source link: https://arthalabbd.com/news/benapole-import-export-suspended-27-28-december-c-and-f-agents-association-2026-12-26"
    ],
    "keywords": "বেনাপোল, আমদানি রপ্তানি বন্ধ, Benapole import export, India import Bangladesh, wholesale Bangladesh",
    "source": {
      "label": "The Business Standard (26 December 2026), ArthaLab report",
      "url": "https://arthalabbd.com/news/benapole-import-export-suspended-27-28-december-c-and-f-agents-association-2026-12-26"
    }
  },
  {
    "id": "blog-2026-12-26-led-flashlight-paiki",
    "image": "/posts/blog-led-flashlight.svg",
    "type": "blog",
    "title": "শীতের সন্ধ্যায় রিচার্জেবল LED ফ্ল্যাশলাইট পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    "titleEn": "Rechargeable LED flashlight wholesale buying guide for online sellers in Bangladesh",
    "date": "2026-12-26",
    "category": "Seller Guide",
    "excerpt": "শীতে দিন ছোট, সন্ধ্যা নামে তাড়াতাড়ি, আর কুয়াশায় আলোর দরকার বাড়ে। পাইকারি ফ্ল্যাশলাইট (rechargeable flashlight wholesale Bangladesh) কেনার আগে ব্যাটারি, আলো ও বডি আর প্যাকেজিং — এই ৩টা দেখুন।",
    "body": [
      "শীতে দিন ছোট, সন্ধ্যা নামে তাড়াতাড়ি, আর কুয়াশায় গ্রাম-শহরের রাস্তায় আলোর দরকার বাড়ে। তাই ডিসেম্বর–জানুয়ারিতে রিচার্জেবল LED ফ্ল্যাশলাইট অনলাইনে ভালো চলে — হালকা পণ্য, ডেলিভারি খরচ কম, আর ভিডিওতে আলোর জোরটা সহজে দেখানো যায়।",
      "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
      "১. ব্যাটারি আর চার্জ: কতক্ষণ ব্যাকআপ দেয়, USB/Type-C চার্জ হয় কিনা, ব্যাটারি ডিসপ্লে আছে কিনা — কোটেশনে স্পষ্ট লিখে নিন। পেজে যা লিখবেন, পণ্যে ঠিক তাই থাকতে হবে, নাহলে রিটার্ন বাড়বে।",
      "২. আলো আর বডি: জুম/ফোকাস হয় কিনা, বডি মজবুত কিনা, সুইচ ঠিকমতো কাজ করে কিনা — স্যাম্পল হাতে নিয়ে অন্ধকারে টেস্ট করুন। শুধু বাক্সের লেখা দেখে বড় স্টক নেবেন না।",
      "৩. প্যাকেজিং আর ওয়ারেন্টি: চার্জিং কেবলসহ আলাদা বাক্সে থাকলে ডেলিভারিতে পণ্য নিরাপদ থাকে। নষ্ট পণ্য বদলির নিয়ম সাপ্লায়ারের সঙ্গে আগে ঠিক করে নিন। প্রথমে ছোট ব্যাচে টেস্ট করে, রিভিউ দেখে তারপর বড় স্টক নিন।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে শীতের পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।"
    ],
    "keywords": "পাইকারি ফ্ল্যাশলাইট, rechargeable flashlight wholesale Bangladesh, LED টর্চ পাইকারি, wholesale Bangladesh, শীতের পণ্য পাইকারি"
  },
  {
    "id": "news-2026-12-26-cod-returns-sellsull",
    "image": "/posts/news-cod-returns.svg",
    "type": "news",
    "title": "২০২৬-এ অনলাইন অর্ডারের ৯৪% ক্যাশ অন ডেলিভারি, পাঠানো পার্সেলের ১২.৭% ফেরত — Sellsull রিপোর্ট",
    "titleEn": "94% of online orders cash on delivery, 12.7% parcels returned in Bangladesh 2026 Sellsull report",
    "date": "2026-12-26",
    "category": "Market Update",
    "excerpt": "Sellsull-এর Bangladesh E-commerce Report 2026 অনুযায়ী তাদের ২০২টি শপের অর্ডারের ৯৪% ছিল ক্যাশ অন ডেলিভারি, আর পাঠানো COD পার্সেলের ১২.৭% ফেরত এসেছে।",
    "body": [
      "বাংলাদেশের অনলাইন বিক্রির নতুন চিত্র উঠে এসেছে Sellsull-এর Bangladesh E-commerce Report 2026-এ। রিপোর্টে তাদের প্ল্যাটফর্মের ২০২টি অনলাইন শপের ৪৯,৩৭২টি অর্ডার বিশ্লেষণ করা হয়েছে (১ জানুয়ারি–২২ ডিসেম্বর ২০২৬)। এর মধ্যে ৯৪% অর্ডারই ছিল ক্যাশ অন ডেলিভারি (COD)।",
      "রিপোর্ট অনুযায়ী, পাঠানো COD পার্সেলের ১২.৭% ফেরত এসেছে। অর্ডারের দাম বাড়লে ফেরতের হারও বেড়েছে: ১,০০০ টাকার নিচে প্রায় ১০%, ১,০০০–২,০০০ টাকায় ১৭.৭% এবং ২,০০০–৫,০০০ টাকায় ২৭.৪%। তবে মনে রাখতে হবে, এটা শুধু Sellsull-এর শপগুলোর তথ্য, পুরো বাংলাদেশের বাজারের হিসাব নয় — বড় শপগুলোর ওজন এতে বেশি।",
      "অনলাইন সেলারদের জন্য শিক্ষা: COD-ই এখনো মূল ভরসা, তাই দামি পণ্যে অর্ডার confirm করা, ঠিকানা যাচাই আর ডেলিভারির আগে কল করা জরুরি। পাইকারি কেনার সময়ও রিটার্নের এই খরচ হিসাব করে দাম ঠিক করুন — শুধু কেনা দাম দেখলে লাভের হিসাব মিলবে না।",
      "Source link: https://sellsull.com/blog/bangladesh-ecommerce-report-2026"
    ],
    "keywords": "ক্যাশ অন ডেলিভারি, COD Bangladesh, parcel return rate, ecommerce Bangladesh 2026, wholesale Bangladesh",
    "source": {
      "label": "Sellsull, Bangladesh E-commerce Report 2026",
      "url": "https://sellsull.com/blog/bangladesh-ecommerce-report-2026"
    }
  },
  {
    id: "blog-2026-12-25-baby-warm-snow-shoes-paiki",
    image: "/posts/blog-baby-snow-shoes.svg",
    type: "blog",
    title: "শীতে বেবি ওয়ার্ম স্নো শু পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    titleEn: "Baby warm snow shoes wholesale buying guide for online sellers in Bangladesh",
    date: "2026-12-25",
    category: "Seller Guide",
    excerpt: "শীতে ছোট বাচ্চার পা ঠান্ডা হয়ে যাওয়া নিয়ে বাবা-মায়ের চিন্তা সবচেয়ে বেশি। পাইকারি বেবি শু (baby warm snow shoes wholesale Bangladesh) কেনার আগে বয়স ও সাইজ, কাপড় ও আস্তরণ আর রঙ ও প্যাকেজিং — এই ৩টা দেখুন।",
    body: [
      "শীতে ছোট বাচ্চার পা ঠান্ডা হয়ে যাওয়া নিয়ে বাবা-মায়ের চিন্তা সবচেয়ে বেশি। তাই ডিসেম্বর–জানুয়ারিতে নবজাতক ও ছোট বাচ্চাদের নরম ওয়ার্ম স্নো শু অনলাইনে ভালো চলে — হালকা পণ্য, ডেলিভারি খরচ কম, আর ছবি/ভিডিওতে নরম ও গরম ভাবটা সহজে বোঝানো যায়।",
      "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
      "১. বয়স আর সাইজ: ০–১৫ মাসের মতো বয়স অনুযায়ী সাইজ আলাদা করে কোটেশনে লিখে নিন। পণ্যের পেজে বয়স ও পায়ের মাপ স্পষ্ট দিলে ভুল সাইজের অর্ডার ও রিটার্ন কমে।",
      "২. কাপড় আর ভেতরের আস্তরণ: বাইরের কাপড় নরম কিনা, ভেতরে গরম আস্তরণ আছে কিনা, সেলাই বাচ্চার পায়ে ঘষা দেবে কিনা — স্যাম্পল হাতে নিয়ে দেখুন। বাচ্চাদের পণ্যে মান খারাপ হলে রিভিউ খারাপ হয় দ্রুত।",
      "৩. রঙ আর প্যাকেজিং: ৩–৪টা জনপ্রিয় রঙ রাখলে ক্রেতার পছন্দ বাড়ে। জোড়া ঠিকমতো বাঁধা ও আলাদা প্যাকেজিং থাকলে ডেলিভারিতে পণ্য পরিষ্কার থাকে। প্রথমে ছোট ব্যাচে টেস্ট করে, রিভিউ দেখে তারপর বড় স্টক নিন।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে শীতের পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।",
    ],
    keywords: "পাইকারি বেবি শু, baby warm snow shoes wholesale Bangladesh, বেবি স্নো শু পাইকারি, wholesale Bangladesh, শীতের পণ্য পাইকারি",
  },
  {
    id: "news-2026-12-25-bkash-amazing-deals",
    image: "/posts/news-bkash-amazing-deals.svg",
    type: "news",
    title: "বছরের শেষে bKash ‘Amazing Deals’: অনলাইন শপে ৩০০ টাকা পর্যন্ত ক্যাশব্যাক, ৩১ ডিসেম্বর পর্যন্ত",
    titleEn: "bKash Amazing Deals year-end cashback for online shops in Bangladesh",
    date: "2026-12-25",
    category: "Market Update",
    excerpt: "বছরের শেষে bKash ‘Amazing Deals’ ক্যাম্পেইনে নির্বাচিত অনলাইন শপে ৩০০ টাকা পর্যন্ত ক্যাশব্যাক রয়েছে, জানিয়েছে The Business Standard। ক্যাম্পেইন চলবে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত।",
    body: [
      "বছরের শেষে bKash সারা দেশে ‘Amazing Deals’ ক্যাম্পেইন চালু করেছে, যেখানে অংশগ্রহণকারী মার্চেন্ট ও সেবায় মোট ১৬,০০০ টাকার বেশি ছাড় ও ক্যাশব্যাকের অফার রয়েছে, জানিয়েছে The Business Standard (২৩ ডিসেম্বর)। ক্যাম্পেইনটি চলবে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত।",
      "অনলাইন সেলারদের জন্য গুরুত্বপূর্ণ অংশ হলো অনলাইন শপের অফার: Rokomari, Cartup, Fabrilife ও Apex4U-সহ নির্বাচিত অনলাইন শপে ৩০০ টাকা পর্যন্ত ক্যাশব্যাক রয়েছে। এছাড়া নির্বাচিত ইলেকট্রনিক্স ও ফার্নিচার আউটলেটে ১,০০০ টাকা পর্যন্ত ক্যাশব্যাক এবং অংশগ্রহণকারী লাইফস্টাইল স্টোরে ২০০ টাকা পর্যন্ত ছাড়ের কথা বলা হয়েছে। কোন আউটলেটে কোন কুপন কোড প্রযোজ্য, তার পুরো তালিকা ও শর্ত ক্যাম্পেইনের offer finder-এ পাওয়া যাবে বলে প্রতিবেদনে বলা হয়েছে।",
      "অনলাইন সেলারদের জন্য শিক্ষা: বছরের শেষের এই সময়ে ক্রেতারা ছাড় ও ক্যাশব্যাক খোঁজেন। নিজের শপে bKash পেমেন্ট থাকলে কোন অফার প্রযোজ্য তা আগে যাচাই করে ক্রেতাকে স্পষ্ট জানান — যাচাই না করে ছাড়ের প্রতিশ্রুতি দিলে অর্ডার বাতিল ও রিটার্ন বাড়তে পারে।",
    ],
    keywords: "bKash Amazing Deals, online shop cashback Bangladesh, e-commerce Bangladesh, year end sale, wholesale Bangladesh",
    source: { label: "The Business Standard (২৩ ডিসেম্বর ২০২৬)", url: "https://www.tbsnews.net/economy/corporates/bkash-offers-over-tk16000-discounts-cashback-through-year-end-amazing-deals" },
  },
  {
    id: "blog-2026-12-24-hair-drying-cap-paiki",
    image: "/posts/blog-hair-drying-cap.svg",
    type: "blog",
    title: "শীতে মাইক্রোফাইবার হেয়ার ড্রায়িং ক্যাপ পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    titleEn: "Microfiber hair drying cap wholesale buying guide for online sellers in Bangladesh",
    date: "2026-12-24",
    category: "Seller Guide",
    excerpt:
      "শীতে গোসলের পর ভেজা চুল নিয়ে ঠান্ডা লাগার ভয় থাকে, তাই ডিসেম্বর–জানুয়ারিতে মাইক্রোফাইবার হেয়ার ড্রায়িং ক্যাপ অনলাইনে ভালো চলে। পাইকারি হেয়ার ড্রায়িং ক্যাপ (microfiber hair drying cap wholesale Bangladesh) কেনার আগে কাপড় ও শোষণক্ষমতা, বোতাম ও সাইজ আর রঙ ও প্যাকেজিং — এই ৩টা দেখুন।",
    body: [
      "শীতে গোসলের পর ভেজা চুল নিয়ে ঠান্ডা লাগার ভয় থাকে, আর প্রতিদিন হেয়ার ড্রায়ার ব্যবহারেও অনেকে চুলের ক্ষতি নিয়ে চিন্তা করেন। তাই ডিসেম্বর–জানুয়ারিতে মাইক্রোফাইবার হেয়ার ড্রায়িং ক্যাপ অনলাইনে ভালো চলে — হালকা পণ্য, ডেলিভারি খরচ কম, আর ভিডিওতে পানি শোষণের বিষয়টা সহজে দেখানো যায়।",
      "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
      "১. কাপড় আর শোষণক্ষমতা: মাইক্রোফাইবার নাকি সাধারণ তোয়ালে কাপড়, GSM/ওজন কত — কোটেশনে লিখে নিন। পাতলা কাপড়ে পানি কম শোষণ হলে ক্রেতা অসন্তুষ্ট হয়ে রিটার্ন বাড়তে পারে।",
      "২. বোতাম আর সাইজ: মাথায় আটকানোর বোতাম/লুপ শক্ত কিনা, লম্বা চুলের জন্য সাইজ যথেষ্ট কিনা দেখুন। পণ্যের পেজে সাইজ আর ব্যবহারের ছবি স্পষ্ট দিলে ভুল অর্ডার কমে।",
      "৩. রঙ আর প্যাকেজিং: ৩–৪টা জনপ্রিয় রঙ রাখলে ক্রেতার পছন্দ বাড়ে। আলাদা পলি/জিপ প্যাকেজিং থাকলে ডেলিভারিতে পণ্য পরিষ্কার থাকে। প্রথমে ছোট ব্যাচে টেস্ট করে, রিভিউ দেখে তারপর বড় স্টক নিন।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে শীতের পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।",
    ],
    keywords:
      "পাইকারি হেয়ার ড্রায়িং ক্যাপ, microfiber hair drying cap wholesale Bangladesh, হেয়ার ক্যাপ পাইকারি, wholesale Bangladesh, শীতের পণ্য পাইকারি",
  },
  {
    id: "news-2026-12-24-bank-cyber-seller-payment",
    image: "/posts/news-bank-cyber.svg",
    type: "news",
    title: "ব্যাংকে সাইবার বিঘ্নে অনলাইন সেলারদের বিক্রির টাকা আটকে, কুরিয়ার পেমেন্টে দেরি",
    titleEn: "Bank cyber disruptions leave online sellers waiting for sales payments in Bangladesh",
    date: "2026-12-24",
    category: "Market Update",
    excerpt:
      "ব্যাংকগুলোতে সাইবার আক্রমণের পর ডিজিটাল লেনদেন সীমিত করায় অনেক অনলাইন সেলার বিক্রির টাকা সময়মতো পাচ্ছেন না, জানিয়েছে bdnews24.com।",
    body: [
      "ব্যাংকগুলোতে সাইবার আক্রমণের পর ডিজিটাল লেনদেন সীমিত করায় অনেক অনলাইন সেলার বিক্রির টাকা সময়মতো পাচ্ছেন না, জানিয়েছে bdnews24.com (২৩ ডিসেম্বর)। কুরিয়ার কোম্পানিগুলো ক্যাশ অন ডেলিভারির টাকা ব্যাংকের মাধ্যমে সেলারদের পাঠায়, সেই প্রক্রিয়াই আটকে গেছে।",
      "ফ্যাশন স্টার্টআপ Auram Bangladesh-এর প্রধান নির্বাহী জানিয়েছেন, তিন দিন ধরে তাঁদের ২ লাখ থেকে ২ লাখ ৫০ হাজার টাকার বিক্রির টাকা কুরিয়ার কোম্পানির কাছে আটকে আছে। e-Commerce Association of Bangladesh-এর পক্ষ থেকে বলা হয়েছে, অনলাইন লেনদেন বন্ধ থাকলে e-commerce খাতই সবচেয়ে বেশি ক্ষতিগ্রস্ত হয়। বাংলাদেশ ব্যাংক ১৪টি প্রতিষ্ঠানকে আক্রান্ত হিসেবে চিহ্নিত করেছে — ১২টি ব্যাংক, একটি নন-ব্যাংক আর্থিক প্রতিষ্ঠান ও একটি মোবাইল ফাইন্যান্সিয়াল সার্ভিস প্রদানকারী। কয়েকটি ব্যাংক দুই দিন পর সীমিত সেবা চালু করেছে, তবে লেনদেনের সীমা কমানো হয়েছে।",
      "অনলাইন সেলারদের জন্য শিক্ষা: বিক্রির টাকা আটকে গেলে নতুন স্টক কেনা কঠিন হয়ে যায়। তাই জরুরি খরচের জন্য আলাদা ছোট রিজার্ভ রাখুন, কুরিয়ারের পেমেন্ট স্ট্যাটাস প্রতিদিন চেক করুন, আর বড় সাপ্লায়ার পেমেন্টের আগে নিজের ব্যাংকের বর্তমান লিমিট জেনে নিন — ব্যাংকভেদে সীমা আলাদা হতে পারে।",
    ],
    keywords:
      "bank cyber Bangladesh, online seller payment, courier COD payment, e-commerce Bangladesh, wholesale Bangladesh",
    source: {
      label: "bdnews24.com (২৩ ডিসেম্বর ২০২৬)",
      url: "https://www.voiceofstartup.bd/en/read/cyber-disruptions-leave-online-shoppers-stranded-sellers-without-sales",
    },
  },
  {
    id: "blog-2026-12-23-electric-kettle-paiki",
    image: "/posts/blog-electric-kettle.svg",
    type: "blog",
    title: "শীতে ইলেকট্রিক কেটলি পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    titleEn: "Electric kettle wholesale buying guide for online sellers in Bangladesh",
    date: "2026-12-23",
    category: "Seller Guide",
    excerpt:
      "শীতে সকালে আর রাতে গরম চা-কফির চাহিদা বাড়ে, তাই ডিসেম্বর–জানুয়ারিতে ইলেকট্রিক কেটলি অনলাইনে ভালো চলে। পাইকারি ইলেকট্রিক কেটলি (electric kettle wholesale Bangladesh) কেনার আগে বডি ও নিরাপত্তা, ধারণক্ষমতা ও ওয়াট আর প্যাকেজিং — এই ৩টা দেখুন।",
    body: [
      "শীতে সকালে আর রাতে গরম চা-কফির চাহিদা বাড়ে, তাই ডিসেম্বর–জানুয়ারিতে ইলেকট্রিক কেটলি অনলাইনে ভালো চলে। ছোট ভিডিওতে পানি গরম হওয়ার গতি দেখানো যায় বলে ক্রেতা সহজে বোঝে, আর পরিবার ও ব্যাচেলর — দুই ধরনের ক্রেতাই কেনে।",
      "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
      "১. বডি আর নিরাপত্তা: স্টেইনলেস স্টিল নাকি প্লাস্টিক বডি, auto shut-off আর boil-dry protection আছে কিনা কোটেশনে লিখে নিন। সস্তা মডেলে পানি লিক বা অতিরিক্ত গরমের অভিযোগ এলে রিটার্ন বাড়ে।",
      "২. ধারণক্ষমতা আর ওয়াট: 1.8L–2L পরিবারের জন্য ভালো, ছোট 0.8L–1L ব্যাচেলর/অফিসের জন্য। ওয়াট বেশি হলে পানি দ্রুত গরম হয় — পণ্যের পেজে লিটার আর ওয়াট দুটোই স্পষ্ট লিখুন, যাতে ক্রেতার ভুল ধারণা না হয়।",
      "৩. প্যাকেজিং আর বদলির শর্ত: কেটলি ডেলিভারিতে আঘাত পেলে বডি বেঁকে যায় বা ঢাকনা ভাঙে। শক্ত বক্স/ফোম প্যাকেজিং আছে কিনা দেখুন, আর ডেড/ত্রুটিপূর্ণ পণ্য বদলির শর্ত সাপ্লায়ারের কাছে আগেই লিখিত নিন। প্রথমে ছোট ব্যাচে টেস্ট করে তারপর বড় স্টক নিন।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে শীতের পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।",
    ],
    keywords:
      "পাইকারি ইলেকট্রিক কেটলি, electric kettle wholesale Bangladesh, কেটলি পাইকারি, wholesale Bangladesh, শীতের পণ্য পাইকারি",
  },
  {
    id: "news-2026-12-23-creative-economy-budget",
    image: "/posts/news-creative-economy.svg",
    type: "news",
    title: "ক্রিয়েটিভ ইকোনমিতে বাজেটে ৫০০ কোটি টাকা বরাদ্দের পরিকল্পনা, e-commerce-এ সহায়তার কথা",
    titleEn: "Government plans Tk500 crore budget allocation for creative economy, e-commerce support mentioned",
    date: "2026-12-23",
    category: "Market Update",
    excerpt:
      "সরকার প্রথমবারের মতো বাংলাদেশের ক্রিয়েটিভ ইকোনমি উন্নয়নে বাজেটে ৫০০ কোটি টাকা বরাদ্দের পরিকল্পনা করেছে, জানিয়েছে The Business Standard (UNB)। এটি এখনো পরিকল্পনার পর্যায়ে।",
    body: [
      "সরকার প্রথমবারের মতো বাংলাদেশের ক্রিয়েটিভ ইকোনমি উন্নয়নে বাজেটে ৫০০ কোটি টাকা বরাদ্দের পরিকল্পনা করেছে, জানিয়েছেন অর্থ ও পরিকল্পনামন্ত্রী আমির খসরু মাহমুদ চৌধুরী (২২ ডিসেম্বর)। খবরটি জানিয়েছে The Business Standard (UNB)।",
      "মন্ত্রীর কথায়, কারিগর, স্বর্ণকারসহ ক্রিয়েটিভ উদ্যোক্তারা পণ্যের ডিজাইন, অর্থায়ন, ব্র্যান্ডিং এবং global e-commerce প্ল্যাটফর্মে যুক্ত হওয়ার ক্ষেত্রে সহায়তা পাবেন। গ্রামীণ কারিগরদের জীবিকা উন্নত করা এবং দেশীয় শিল্পকর্মকে মূল অর্থনীতিতে আনার লক্ষ্যের কথাও বলা হয়েছে।",
      "অনলাইন সেলারদের জন্য শিক্ষা: হস্তশিল্প, গহনা বা নিজস্ব ডিজাইনের পণ্য বিক্রি করলে ব্র্যান্ডিং আর e-commerce সহায়তার সুযোগ আসতে পারে। এখন থেকেই পণ্যের ভালো ছবি, নিজস্ব ব্র্যান্ড নাম আর প্যাকেজিং গুছিয়ে রাখলে সুযোগ এলে দ্রুত কাজে লাগানো যাবে। এটি এখনো পরিকল্পনার পর্যায়ে — বরাদ্দ চূড়ান্ত হলে বিস্তারিত জানা যাবে।",
    ],
    keywords:
      "creative economy Bangladesh, e-commerce Bangladesh, online seller Bangladesh, wholesale Bangladesh, B2B news",
    source: {
      label: "The Business Standard / UNB (২২ ডিসেম্বর ২০২৬)",
      url: "https://www.tbsnews.net/economy/govt-plans-tk500cr-allocation-develop-creative-economy-khosru-1640326",
    },
  },
  {
    id: "blog-2026-12-22-hair-dryer-paiki",
    image: "/posts/blog-hair-dryer.svg",
    type: "blog",
    title: "শীতে হেয়ার ড্রায়ার পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    titleEn: "Hair dryer wholesale buying guide for online sellers in Bangladesh",
    date: "2026-12-22",
    category: "Seller Guide",
    excerpt:
      "শীতে ভেজা চুল শুকাতে দেরি হয়, ঠান্ডাও লাগে — তাই ডিসেম্বর–জানুয়ারিতে মিনি হেয়ার ড্রায়ারের চাহিদা বাড়ে। পাইকারি হেয়ার ড্রায়ার (hair dryer wholesale Bangladesh) কেনার আগে ওয়াট ও overheat protection, প্লাগ-ভোল্টেজ আর ছোট ব্যাচ টেস্ট — এই ৩টা দেখুন।",
    body: [
      "শীতে ভেজা চুল শুকাতে দেরি হয়, ঠান্ডাও লাগে — তাই ডিসেম্বর–জানুয়ারিতে মিনি হেয়ার ড্রায়ারের চাহিদা বাড়ে। ছোট, হালকা আর ভাঁজ করা যায় এমন মডেল অনলাইনে বিক্রির জন্য সুবিধাজনক, কারণ ডেলিভারি খরচ কম আর ছোট ভিডিওতেই পণ্যটা বোঝানো যায়।",
      "পাইকারি কেনার সময় ৩টা জিনিস দেখুন:",
      "১. গরম হওয়া আর সুরক্ষা: সস্তা মডেলে অতিরিক্ত গরম হয়ে বন্ধ হয়ে যাওয়া বা পোড়া গন্ধের অভিযোগ আসে। কোটেশন নেওয়ার সময় ওয়াট, হিট সেটিং কয়টা, আর overheat protection আছে কিনা লিখে নিন। পণ্যের পেজে ব্যবহারের সতর্কতা স্পষ্ট লিখুন।",
      "২. প্লাগ আর ভোল্টেজ: বাংলাদেশের সকেটে চলবে এমন প্লাগ ও 220V সাপোর্ট আছে কিনা confirm করুন। ভুল প্লাগের স্টক এলে রিটার্ন বাড়ে, লাভ কমে।",
      "৩. ছোট ব্যাচে টেস্ট, ওয়ারেন্টি শর্ত পরিষ্কার: প্রথমে ছোট ব্যাচে ১–২টা মডেল টেস্ট করুন। সাপ্লায়ারের কাছে ডেড/ত্রুটিপূর্ণ পণ্য বদলির শর্ত আগেই লিখিত নিন, যাতে ক্রেতার অভিযোগে নিজের পকেট থেকে ক্ষতি না হয়।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে শীতের পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।",
    ],
    keywords:
      "পাইকারি হেয়ার ড্রায়ার, hair dryer wholesale Bangladesh, মিনি হেয়ার ড্রায়ার পাইকারি, wholesale Bangladesh, শীতের পণ্য পাইকারি",
  },
  {
    id: "news-2026-12-22-daraz-1212-sale",
    image: "/posts/news-daraz-1212.svg",
    type: "news",
    title: "Daraz-এর 12.12 year-end sale: clearance-এ 80% পর্যন্ত ছাড় ছিল",
    titleEn: "Daraz 12.12 year-end sale offered up to 80% off on clearance items",
    date: "2026-12-22",
    category: "Market Update",
    excerpt:
      "Daraz Bangladesh-এর 12.12 Grand Year-End Sale চলেছে ১১ ডিসেম্বর রাত ৮টা থেকে ২০ ডিসেম্বর পর্যন্ত, জানিয়েছে The Business Standard। clearance পণ্যে 80% পর্যন্ত ছাড় ছিল।",
    body: [
      "Daraz Bangladesh-এর 12.12 Grand Year-End Sale চলেছে ১১ ডিসেম্বর রাত ৮টা থেকে ২০ ডিসেম্বর পর্যন্ত, জানিয়েছে The Business Standard। ক্যাম্পেইনে clearance পণ্যে 80% পর্যন্ত ছাড়, Hot Deals-এ 75% পর্যন্ত ছাড় এবং eligible payment-এ 15% পর্যন্ত discount/cashback ছিল।",
      "Electronics, fashion, home appliance, health & beauty আর নিত্যপ্রয়োজনীয় পণ্যে flash sale ও Mega Deals ছিল। Daraz Choice-এ ৩টা eligible পণ্য কিনলে free delivery, ৫টা কিনলে free gift ও free delivery-র অফারও ছিল। Payment partner হিসেবে bKash, Nagadসহ একাধিক ব্যাংক ছিল।",
      "অনলাইন সেলারদের জন্য শিক্ষা: বড় প্ল্যাটফর্ম বছর শেষে clearance আর bundle অফার দিয়ে স্টক খালি করে। ছোট সেলাররাও শীতের সিজন শেষের আগে bundle (২–৩টা পণ্য একসাথে) আর delivery অফার দিয়ে আটকে থাকা স্টক দ্রুত শেষ করতে পারে — তবে ছাড় দেওয়ার আগে পাইকারি দামে মার্জিন হিসাব করে নিতে হবে।",
    ],
    keywords:
      "Daraz 12.12, year-end sale Bangladesh, clearance sale, online seller Bangladesh, e-commerce news, wholesale Bangladesh",
    source: {
      label: "The Business Standard (৯ ডিসেম্বর ২০২৬)",
      url: "https://www.tbsnews.net/economy/corporates/daraz-1212-year-end-sale-begins-11-december-80-clearance-items-1628111",
    },
  },
  {
    id: "blog-2026-12-21-lint-remover-paiki",
    image: "/posts/blog-lint-remover.svg",
    type: "blog",
    title: "শীতে লিন্ট রিমুভার পাইকারি কিনবেন কেন — অনলাইন সেলারদের গাইড",
    titleEn: "Lint remover wholesale buying guide for online sellers in Bangladesh",
    date: "2026-12-21",
    category: "Seller Guide",
    excerpt:
      "শীতে সোয়েটার-শালে রোঁয়া ওঠার সমস্যাই লিন্ট রিমুভারকে ডিসেম্বর–জানুয়ারির বিক্রির পণ্য বানায়। পাইকারি লিন্ট রিমুভার (lint remover wholesale Bangladesh) কেনার আগে ব্লেড, রিচার্জেবল কিনা আর ছোট ব্যাচ — এই ৩টা দেখুন।",
    body: [
      "শীত এলেই সোয়েটার, শাল আর ব্লেজার বের হয় — আর সঙ্গে আসে কাপড়ে রোঁয়া ওঠার সমস্যা। এই ছোট সমস্যাটাই লিন্ট রিমুভারকে ডিসেম্বর–জানুয়ারিতে অনলাইনে বিক্রির মতো পণ্য বানায়। আগে-পরের (before-after) ছোট ভিডিওতেই ক্রেতা বুঝে যায় পণ্যটা কী কাজ করে, তাই বিজ্ঞাপনে বোঝানোর খরচ কম।",
      "১. ব্লেড আর সুরক্ষা জাল (protector net): সস্তা মডেলে পাতলা কাপড় কেটে গেলে রিটার্ন আর বাজে রিভিউ দুটোই বাড়ে। স্টেইনলেস ব্লেড ও সুরক্ষা জাল আছে এমন মডেল নিন, আর পণ্যের পেজে লিখুন কোন কাপড়ে ব্যবহার করা যাবে না।",
      "২. রিচার্জেবল কিনা: ব্যাটারি-চালিত সস্তা মডেলের চেয়ে USB রিচার্জেবল মডেলে অভিযোগ কম আসে। কোটেশন নেওয়ার সময় ব্যাটারি ব্যাকআপ, চার্জিং পোর্ট আর অতিরিক্ত ব্লেড আছে কিনা লিখে নিন।",
      "৩. ছোট ব্যাচে টেস্ট, সিজন শেষের আগেই শেষ: শীতের সিজন ছোট। বড় স্টক না নিয়ে ছোট ব্যাচে ১–২টা মডেল টেস্ট করুন, যেটা চলবে সেটাই আবার নিন। ফেব্রুয়ারির আগেই স্টক শেষ করার পরিকল্পনা রাখুন।",
      "ভালো দামে কিনতে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে লিন্ট রিমুভারসহ শীতের পাইকারি পণ্য দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।",
    ],
    keywords:
      "পাইকারি লিন্ট রিমুভার, lint remover wholesale Bangladesh, ফ্যাব্রিক শেভার পাইকারি, wholesale Bangladesh, শীতের পণ্য পাইকারি",
  },
  {
    id: "news-2026-12-21-square-shc100",
    image: "/posts/news-square-shc100.svg",
    type: "news",
    title: "ওষুধের দোকানের জন্য ডিজিটাল অর্ডার অ্যাপ আনল Square Pharmaceuticals",
    titleEn: "Square Pharmaceuticals launches SHC100 digital ordering app for chemist shops",
    date: "2026-12-21",
    category: "Market Update",
    excerpt:
      "Square Pharmaceuticals কেমিস্ট শপগুলোর জন্য SHC100 ডিজিটাল অর্ডারিং অ্যাপ চালু করেছে, জানিয়েছে The Daily Star।",
    body: [
      "বাংলাদেশের শীর্ষ ওষুধ কোম্পানি Square Pharmaceuticals PLC দেশের কেমিস্ট শপগুলোর জন্য SHC100 নামে একটি ডিজিটাল অর্ডারিং অ্যাপ চালু করেছে, জানিয়েছে The Daily Star। এখন ওষুধের দোকানগুলো মোবাইল বা কম্পিউটার থেকে সরাসরি পণ্যের অর্ডার দিতে পারবে।",
      "কোম্পানির লক্ষ্য রিয়েল-টাইমে অর্ডার প্রক্রিয়া ডিজিটাল করা এবং দূরের এলাকার ছোট দোকানগুলোকেও (pocket outlets) সরবরাহ নেটওয়ার্কে আনা। ভবিষ্যতে এই প্ল্যাটফর্মে হোম ডেলিভারি যোগ করার কথাও ভাবছে কোম্পানিটি, কর্মীদের জন্য পাইলট ইতিমধ্যে চলছে।",
      "অনলাইন সেলারদের জন্য শিক্ষা: বড় কোম্পানিগুলোও এখন B2B অর্ডার অনলাইনে নিচ্ছে। পাইকারি কেনাকাটা ধীরে ধীরে ফোন/দোকান-নির্ভর থেকে অ্যাপ ও প্ল্যাটফর্ম-নির্ভর হচ্ছে — যারা আগে ডিজিটাল অর্ডারে অভ্যস্ত হবে, তারাই ভালো দাম ও দ্রুত সরবরাহ পাবে।",
    ],
    keywords:
      "Square Pharmaceuticals, SHC100, B2B Bangladesh, digital ordering, wholesale Bangladesh, B2B news",
    source: {
      label: "The Daily Star (১৩ ডিসেম্বর ২০২৬)",
      url: "https://www.thedailystar.net/business/news/square-pharmaceuticals-launches-digital-ordering-platform-chemist-shops-4359851",
    },
  },
  {
    id: "blog-2026-12-20-hoodie-sweatshirt-paiki",
    image: "/posts/blog-hoodie.svg",
    type: "blog",
    title: "শীতে হুডি ও সোয়েটশার্ট পাইকারি কিনবেন যেভাবে — অনলাইন সেলারদের গাইড",
    titleEn: "Hoodie and sweatshirt wholesale buying guide for online sellers in Bangladesh",
    date: "2026-12-20",
    category: "Seller Guide",
    excerpt:
      "ডিসেম্বর–জানুয়ারি শীতের পোশাকের আসল সিজন। পাইকারি হুডি (hoodie wholesale Bangladesh) কেনার আগে সাইজ চার্ট, ছোট ব্যাচ টেস্ট আর কাপড়ের GSM — এই ৩টা জিনিস ঠিক করলেই রিটার্ন কমবে।",
    body: [
      "ডিসেম্বর–জানুয়ারি বাংলাদেশে শীতের পোশাকের আসল সিজন। এই সময়ে হুডি আর সোয়েটশার্ট অনলাইনে সবচেয়ে বেশি চলে, কারণ তরুণ ক্রেতা ও ছাত্রদের কাছে এটা প্রতিদিনের পোশাক। কিন্তু পাইকারি কেনার সময় ৩টা ভুল করলে লাভের বদলে রিটার্ন বাড়ে।",
      "১. সাইজ চার্ট আগে ঠিক করুন: হুডি/সোয়েটশার্টে সবচেয়ে বেশি রিটার্ন আসে সাইজ না মিললে। M, L, XL — প্রতিটা সাইজের বুক ও লম্বার মাপ ছবিতে পরিষ্কার লিখুন। এক সাইজ সবাইকে চলবে ভেবে বড় স্টক নেবেন না।",
      "২. ছোট ব্যাচে টেস্ট করুন: শীতের সিজন ছোট। ডিসেম্বরে বড় আমদানি অর্ডার দিলে পণ্য আসতে আসতে সিজন শেষ হয়ে যেতে পারে। আগে ছোট ব্যাচে ২–৩টা রং টেস্ট করুন, যেটা চলবে সেটাই আবার নিন। ফেব্রুয়ারির আগেই স্টক শেষ করার পরিকল্পনা রাখুন, না হলে পণ্য পরের শীত পর্যন্ত আটকে থাকবে।",
      "৩. কাপড়ের ঘনত্ব (GSM) জিজ্ঞেস করুন: পাতলা কাপড়ের হুডি ছবিতে ভালো লাগলেও হাতে পেয়ে ক্রেতা ফেরত দেয়। কোটেশন নেওয়ার সময় GSM, জিপার/সেলাইয়ের মান আর রং ওঠার গ্যারান্টি আছে কিনা লিখে নিন।",
      "ভালো দামে কিনতে চাইলে middleman ছাড়া সরাসরি manufacturer/importer-এর কাছ থেকে কোটেশন নিন। SupplySetu-তে শীতের পণ্যসহ পাইকারি ক্যাটালগ দেখে কোটেশন রিকোয়েস্ট পাঠাতে পারবেন: https://supplysetu.pages.dev — ওয়েবসাইটের দাম estimate, আসল দাম কোটেশনে confirm হবে।",
    ],
    keywords:
      "পাইকারি হুডি, hoodie wholesale Bangladesh, সোয়েটশার্ট পাইকারি, wholesale Bangladesh, শীতের পোশাক পাইকারি",
  },
  {
    id: "news-2026-12-20-shopup-export",
    image: "/posts/news-shopup.svg",
    type: "news",
    title: "B2B প্ল্যাটফর্ম ShopUp-এর রপ্তানি আয় ১০ মাসে ৪.৬ মিলিয়ন ডলার",
    titleEn: "B2B platform ShopUp earns $4.6 million from exports in 10 months",
    date: "2026-12-20",
    category: "Market Update",
    excerpt:
      "বাংলাদেশের B2B কমার্স প্ল্যাটফর্ম ShopUp জানুয়ারি–অক্টোবর ২০২৬-এ প্রায় ৪.৬ মিলিয়ন ডলার রপ্তানি আয় করেছে, জানিয়েছে Industry Insider BD।",
    body: [
      "বাংলাদেশের B2B কমার্স প্ল্যাটফর্ম ShopUp জানুয়ারি–অক্টোবর ২০২৬-এ প্রায় ৪.৬ মিলিয়ন ডলার রপ্তানি আয় করেছে। তারা স্থানীয় সরবরাহকারীদের সঙ্গে Gulf ও Middle East-এর ক্রেতাদের সংযোগ করে এই বাণিজ্য করেছে, এমনটাই জানিয়েছে Industry Insider BD।",
      "এর মধ্যে বড় একটি চালান ছিল ৪৬৫ মেট্রিক টন সুগন্ধি চাল, যার মূল্য ৮০০,৯০০ ডলার। ShopUp ২০২৭ সালে আরও বাজার ও পণ্যের ক্যাটাগরি বাড়িয়ে এই রপ্তানি দ্বিগুণের বেশি করতে চায়।",
      "অনলাইন সেলারদের জন্য শিক্ষা: B2B প্ল্যাটফর্মে সরবরাহকারী সরাসরি ক্রেতার কাছে পৌঁছালে মাঝের খরচ কমে। বাংলাদেশেও পাইকারি কেনাকাটা ধীরে ধীরে অনলাইন প্ল্যাটফর্মের দিকে যাচ্ছে।",
    ],
    keywords:
      "ShopUp, B2B Bangladesh, রপ্তানি, wholesale Bangladesh, B2B platform news",
    source: {
      label: "Industry Insider BD",
      url: "https://www.industryinsiderbd.com/article/shopup-earns-dollar46-million-from-exports-in-10-months",
    },
  },
  {
    id: "blog-2026-12-19-paiki-product-online-seller",
    image: "/posts/blog-paiki-guide.svg",
    type: "blog",
    title: "অনলাইন সেলারদের জন্য পাইকারি পণ্য কেনার সহজ গাইড — middleman ছাড়া",
    titleEn: "Wholesale product buying guide for online sellers in Bangladesh",
    date: "2026-12-19",
    category: "Seller Guide",
    excerpt:
      "Facebook বা Daraz-এ sell করেন? পাইকারি পণ্য (wholesale product Bangladesh) কেনার আগে MOQ, পাইকারি price আর market price কীভাবে বুঝবেন, কোন জায়গা থেকে কিনলে ভালো price পাবেন — সহজ বাংলায় পুরো গাইড।",
    body: [
      "অনলাইন সেলারদের সবচেয়ে বড় সমস্যা হলো সঠিক দামে পণ্য পাওয়া। মাঝে middleman থাকলে প্রতিটি পণ্যে দাম বেড়ে যায়, আর seller-এর লাভ কমে যায়। তাই manufacturer বা China-direct importer-এর কাছ থেকে সরাসরি পাইকারি পণ্য কেনাই সবচেয়ে লাভজনক।",
      "প্রথমে MOQ বুঝুন। MOQ মানে Minimum Order Quantity — সর্বনিম্ন যত পিস কিনতে হবে। নতুন seller হলে কম MOQ-এর পণ্য দিয়ে শুরু করুন, যেমন ১২–২০ পিস। এতে পুঁজি কম লাগে, risk-ও কম থাকে।",
      "তারপর পাইকারি price আর market price তুলনা করুন। ধরুন একটি পণ্যের পাইকারি price ৳420–480 আর market price ৳950–1,050 — মানে আপনি প্রায় দ্বিগুণ দামে sell করতে পারবেন, delivery charge আর ad খরচ বাদ দিয়েও লাভ থাকবে। SupplySetu-র প্রতিটি পণ্যে এই দুটি price পাশাপাশি দেওয়া আছে।",
      "কোন জায়গা থেকে কিনবেন? Gadget-এর জন্য Motaleb Plaza (Hatirpool), kitchen ও beauty tools-এর জন্য Chawkbazar, electrical পণ্যের জন্য Gulistan ও Nawabpur ভালো price দেয়। বেশি পরিমাণে কিনলে China-direct importer-এর কাছ থেকে আরো কম দাম পাওয়া যায়, তবে shipping ও customs খরচ হিসাব করে নিতে হবে।",
      "সবশেষে, website-এর price estimate range — আসল final price quotation-এ confirm হয়। তাই অর্ডারের আগে quotation নিন, stock ও delivery charge জেনে নিন। SupplySetu-তে পণ্যে click করে quotation request পাঠালেই admin যাচাই করে দাম জানিয়ে দেবে।",
    ],
    keywords:
      "পাইকারি পণ্য, wholesale product Bangladesh, paikari bazar, online seller product sourcing, gadget wholesale, kitchen product wholesale, beauty tools wholesale, MOQ",
  },
  {
    id: "news-2026-12-19-winter-product-demand",
    image: "/posts/news-winter.svg",
    type: "news",
    title: "শীত বাড়তেই রুম হিটার ও গরম পানির ব্যাগের চাহিদা বেড়েছে",
    titleEn: "Winter product demand rises in Bangladesh — room heater, hot water bag",
    date: "2026-12-19",
    category: "Market Update",
    excerpt:
      "ডিসেম্বরের শীতে ঢাকার বাজারে রুম হিটার, গিজার ও electric hot water bag-এর চাহিদা বেড়েছে। Online seller-দের জন্য এখনই stock করার সময়।",
    body: [
      "শীতের তীব্রতা বাড়ার সঙ্গে সঙ্গে রাজধানীসহ দেশের বিভিন্ন বাজারে রুম হিটার, গিজার ও বৈদ্যুতিক কেটলির চাহিদা উল্লেখযোগ্য হারে বেড়েছে। গত ১০ ডিসেম্বর গুলিস্তানের স্টেডিয়াম মার্কেট ও বায়তুল মোকাররম মার্কেট ঘুরে এমন চিত্র দেখা গেছে বলে জানিয়েছে বাংলা ধ্বনি। ব্যবসায়ীরা বলছেন, শীত জেঁকে বসার আগেই এবার রুম হিটার ও গিজারের বিক্রি শুরু হয়েছে, বিশেষ করে উত্তরাঞ্চলে তাপমাত্রা কমায় চাহিদা আরো বেশি।",
      "ছোট শীতের পণ্যের মধ্যে electric hot water bag-ও নজরে আসছে। ডিসেম্বর ২০২৬-এ বড় BD online shop-গুলোতে basic model প্রায় ৳220–360 দামে list করা আছে বলে জানিয়েছে Gadget Garden (১৬ ডিসেম্বর ২০২৬ update)। সবচেয়ে ঠান্ডা সপ্তাহগুলো সাধারণত ডিসেম্বরের শেষ ও জানুয়ারিতে আসে, তখনই এসব পণ্যের খোঁজ সবচেয়ে বেশি বাড়ে।",
      "Online seller-দের জন্য পরামর্শ: শীতের পণ্য (room heater, hot water bag, lint remover, hand warmer) এখনই পাইকারি দামে stock করুন। শীত বাড়লে চাহিদা ও দাম দুটোই বাড়তে পারে। SupplySetu-র Winter Deal section-এ শীতের ১০টি পণ্য পাইকারি price ও market price সহ দেওয়া আছে, quotation-এ আসল দাম confirm হবে।",
    ],
    keywords:
      "শীতের পণ্য, room heater wholesale Bangladesh, hot water bag price, winter product demand, পাইকারি শীতের পণ্য",
    source: {
      label: "বাংলা ধ্বনি (১২ ডিসেম্বর ২০২৬) ও Gadget Garden (১৬ ডিসেম্বর ২০২৬)",
      url: "https://www.bangladhwani.com/business/article/%E0%A6%B6%E0%A6%A4%E0%A6%B0-%E0%A6%86%E0%A6%97%E0%A6%AE%E0%A6%A8-%E0%A6%AC%E0%A6%A6%E0%A6%AF%E0%A6%A4%E0%A6%95-%E0%A6%AA%E0%A6%A3%E0%A6%AF%E0%A6%B0-%E0%A6%9A%E0%A6%B9%E0%A6%A6-%E0%A6%AC%E0%A6%A6%E0%A6%A7-5d721ed3",
    },
  },
];
