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
  source?: { label: string; url: string };
};

// Protidin notun post ekhane add hobe (Blogs + News). Newest first.
export const postsData: Post[] = [
  {
    id: "blog-2026-12-19-paiki-product-online-seller",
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
