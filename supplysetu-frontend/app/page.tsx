 "use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, Bell, Check, ChevronDown, ClipboardList, Filter,
  Gem, Grid2X2, Home, Menu, Package, Search, ShieldCheck, ShoppingBag,
  Smartphone, Sparkles, Store, Utensils, X, Send, LayoutDashboard,
  CircleDollarSign, Truck, Users, ChartNoAxesCombined, Newspaper, BookOpen
} from "lucide-react";
import { catalogProductsData } from "./products-data";
import { postsData, type Post } from "./posts-data";

type Product = {
  id: string | number; name: string; en: string; category: string; price: string;
  moq: number | string; stock: string; description: string; image: string; categoryId?: string; keywords?: string; marketPrice?: string; priceNote?: string; location?: string; features?: string[]; audience?: string;
};
type SessionUser = { id: string; email: string; name: string; role: "BUYER" | "SUPPLIER" | "ADMIN"; status: string };
type ApiCategory = { id: string; name: string; nameBn?: string; slug: string };
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
const API_IMAGE_FALLBACK = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80";
async function apiRequest(path: string, options: RequestInit = {}, token?: string) {
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

const products: Product[] = catalogProductsData;

const categories = ["সব", "Gadgets & Mobile Accessories", "Home & Kitchen", "Beauty Tools", "Winter Fashion"];

export default function HomePage() {
  const [page, setPage] = useState("home");
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(products);
  const [categoriesApi, setCategoriesApi] = useState<ApiCategory[]>([]);
  const [apiStatus, setApiStatus] = useState("connecting");
  const [token, setToken] = useState("");
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authName, setAuthName] = useState("");
  const [authRole, setAuthRole] = useState<"BUYER" | "SUPPLIER">("BUYER");
  const [authError, setAuthError] = useState("");
  const [supplierProductName, setSupplierProductName] = useState("");
  const [supplierProductNameBn, setSupplierProductNameBn] = useState("");
  const [supplierCategoryId, setSupplierCategoryId] = useState("");
  const [supplierPriceMin, setSupplierPriceMin] = useState("100");
  const [supplierPriceMax, setSupplierPriceMax] = useState("150");
  const [supplierMoq, setSupplierMoq] = useState("12");
  const [buyerInquiryRows, setBuyerInquiryRows] = useState<any[]>([]);
  const [adminSupplierRows, setAdminSupplierRows] = useState<any[]>([]);
  const [adminProductRows, setAdminProductRows] = useState<any[]>([]);
  const [adminOfferRows, setAdminOfferRows] = useState<any[]>([]);
  const [adminInquiryRows, setAdminInquiryRows] = useState<any[]>([]);
  const [quoteInputs, setQuoteInputs] = useState<Record<string,string>>({});
  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("সব");
  const [selected, setSelected] = useState<Product>(products[0]);
  const [quantity, setQuantity] = useState("12");
  const [location, setLocation] = useState("ঢাকা");
  const [toast, setToast] = useState("");
  const [inquiries, setInquiries] = useState(2);
  const [submitted, setSubmitted] = useState(false);
  const [approved, setApproved] = useState<number[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post>(postsData[0]);

  const bn = lang === "bn";
  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("supplysetu_token") : null;
    if (saved) { setToken(saved); apiRequest("/auth/me", {}, saved).then((u) => setSessionUser(u)).catch(() => { window.localStorage.removeItem("supplysetu_token"); setToken(""); }); }
    Promise.all([apiRequest("/products"), apiRequest("/categories")]).then(([items, cats]) => {
      const mapped: Product[] = (items as any[]).map((p) => {
        const offers = p.offers || []; const min = offers.length ? Math.min(...offers.map((o:any)=>o.minPrice)) : null; const max = offers.length ? Math.max(...offers.map((o:any)=>o.maxPrice)) : null;
        return { id:p.id, name:p.nameBn || p.name, en:p.name, category:p.category?.name || "Wholesale", categoryId:p.categoryId, price:min === null ? (bn ? "দাম জানতে কোটেশন" : "Request quote") : `৳${min}–${max}`, moq:offers.length ? Math.min(...offers.map((o:any)=>o.moq)) : 1, stock:offers.some((o:any)=>o.stockQty>0) ? "স্টকে আছে" : "স্টক যাচাই হবে", description:p.descriptionBn || p.description || "", image:p.images?.[0]?.url || API_IMAGE_FALLBACK };
      });
      setCatalogProducts([...mapped, ...products.filter(d => !mapped.some((m:any) => m.en.toLowerCase() === d.en.toLowerCase()))]); setCategoriesApi(cats); setApiStatus("online");
      if (cats.length && !supplierCategoryId) setSupplierCategoryId(cats[0].id);
      
    }).catch(() => setApiStatus("offline"));
  }, []);

  useEffect(() => {
    if (!token) return;
    if (page === "buyer" && sessionUser?.role === "BUYER") apiRequest("/buyer/inquiries", {}, token).then(setBuyerInquiryRows).catch((e) => setToast(e.message));
    if (page === "admin" && sessionUser?.role === "ADMIN") {
      Promise.all([apiRequest("/admin/suppliers/pending", {}, token), apiRequest("/admin/products/pending", {}, token), apiRequest("/admin/offers/pending", {}, token), apiRequest("/admin/inquiries", {}, token)]).then(([suppliers, pendingProducts, pendingOffers, pendingInquiries]) => { setAdminSupplierRows(suppliers); setAdminProductRows(pendingProducts); setAdminOfferRows(pendingOffers); setAdminInquiryRows(pendingInquiries); }).catch((e) => setToast(e.message));
    }
  }, [token, page, sessionUser]);

  const reviewSupplier = async (id:string, approve:boolean) => { try { await apiRequest(`/admin/suppliers/${id}/review?approve=${approve}`,{method:"PATCH"},token); setAdminSupplierRows(rows=>rows.filter(r=>r.id!==id)); setToast(bn?"Supplier verification আপডেট হয়েছে।":"Supplier verification updated."); } catch(e:any){setToast(e.message);} };
  const reviewProduct = async (id:string, approve:boolean) => { try { await apiRequest(`/admin/products/${id}/review?approve=${approve}`,{method:"PATCH"},token); setAdminProductRows(rows=>rows.filter(r=>r.id!==id)); setToast(bn?"পণ্যের approval status আপডেট হয়েছে।":"Product review updated."); } catch(e:any){setToast(e.message);} };
  const reviewOffer = async (id:string, approve:boolean) => { try { await apiRequest(`/admin/offers/${id}/review?approve=${approve}`,{method:"PATCH"},token); setAdminOfferRows(rows=>rows.filter(r=>r.id!==id)); setToast(bn?"অফারের approval status আপডেট হয়েছে।":"Offer review updated."); } catch(e:any){setToast(e.message);} };
  const sendQuotation = async (inquiryId:string) => { const price=Number(quoteInputs[inquiryId]); if(!price || price<1){setToast(bn?"একটি বৈধ প্রতি-পিস মূল্য দিন।":"Enter a valid unit price.");return;} try { await apiRequest("/admin/quotations",{method:"POST",body:JSON.stringify({inquiryId,unitPrice:price,deliveryCharge:0,validityNote:"Price and stock subject to confirmation"})},token); setAdminInquiryRows(rows=>rows.filter(r=>r.id!==inquiryId)); setToast(bn?"ক্রেতাকে কোটেশন পাঠানো হয়েছে।":"Quotation created for the buyer."); } catch(e:any){setToast(e.message);} };

  const filtered = useMemo(() => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    return catalogProducts.filter(p => {
      if (category !== "সব" && p.category !== category) return false;
      if (!tokens.length) return true;
      const hay = `${p.name} ${p.en} ${p.category} ${p.description} ${p.keywords || ""} ${p.location || ""} ${p.marketPrice || ""} wholesale paikari পাইকারি`.toLowerCase();
      return tokens.some(t => hay.includes(t));
    });
  }, [query, category, catalogProducts]);

  const openProduct = (p: Product) => { setSelected(p); setPage("detail"); setToast(""); };
  const requestQuote = async () => {
    if (!quantity || (typeof selected.moq === "number" && Number(quantity) < selected.moq)) return;
    if (!token || sessionUser?.role !== "BUYER") { setToast(bn ? "কোটেশন পাঠাতে Buyer হিসেবে লগইন করুন।" : "Please log in as a Buyer to request a quotation."); setPage("account"); return; }
    try {
      await apiRequest("/inquiries", { method:"POST", body:JSON.stringify({ productId:String(selected.id), quantity:Number(quantity), deliveryLocation:location }) }, token);
      setInquiries(v => v + 1); setSubmitted(true); setToast(bn ? "আপনার কোটেশন রিকোয়েস্ট জমা হয়েছে।" : "Your quotation request has been submitted.");
    } catch (e:any) { setToast(e.message || (bn ? "রিকোয়েস্ট পাঠানো যায়নি।" : "Could not submit request.")); }
  };

  const submitAuth = async () => {
    setAuthError("");
    try {
      const path = authMode === "login" ? "/auth/login" : "/auth/register";
      const payload:any = { email:authEmail, password:authPassword };
      if (authMode === "register") Object.assign(payload,{ name:authName, role:authRole });
      const result = await apiRequest(path,{method:"POST",body:JSON.stringify(payload)});
      window.localStorage.setItem("supplysetu_token",result.accessToken); setToken(result.accessToken); setSessionUser(result.user); setPage(result.user.role === "ADMIN" ? "admin" : result.user.role === "SUPPLIER" ? "supplier" : "buyer"); setToast(bn ? "সফলভাবে লগইন হয়েছে।" : "Signed in successfully.");
    } catch(e:any) { setAuthError(e.message || "Authentication failed"); }
  };
  const logout = () => { window.localStorage.removeItem("supplysetu_token"); setToken(""); setSessionUser(null); setPage("home"); setToast(bn ? "লগআউট হয়েছে।" : "Signed out."); };

  const submitSupplierProduct = async () => {
    if (!token || sessionUser?.role !== "SUPPLIER") { setToast(bn ? "পণ্য জমা দিতে Supplier হিসেবে লগইন করুন।" : "Please log in as a Supplier."); setPage("account"); return; }
    try {
      const slugBase = supplierProductName.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
      const slug = (slugBase || "product") + "-" + Date.now().toString().slice(-5);
      const product = await apiRequest("/products",{method:"POST",body:JSON.stringify({name:supplierProductName,nameBn:supplierProductNameBn || undefined,slug,categoryId:supplierCategoryId})},token);
      await apiRequest("/products/offers",{method:"POST",body:JSON.stringify({productId:product.id,minPrice:Number(supplierPriceMin),maxPrice:Number(supplierPriceMax),moq:Number(supplierMoq)})},token);
      setToast(bn ? "পণ্য ও অফার জমা হয়েছে; Admin approval প্রয়োজন।" : "Product and offer submitted for admin approval."); setSupplierProductName(""); setSupplierProductNameBn("");
    } catch(e:any) { setToast(e.message || "Could not submit product"); }
  };

  const nav = [
    { id: "home", label: bn ? "হোম" : "Home", icon: Home },
    { id: "products", label: bn ? "পণ্য" : "Products", icon: Grid2X2 },
    { id: "blogs", label: "Blogs", icon: BookOpen },
    { id: "news", label: "News", icon: Newspaper },
    { id: "buyer", label: bn ? "ক্রেতা" : "Buyer", icon: ShoppingBag },
    { id: "supplier", label: bn ? "সাপ্লায়ার" : "Supplier", icon: Store },
    { id: "admin", label: "Admin", icon: ShieldCheck }
  ];

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")} aria-label="SupplySetu home">
          <span className="brand-mark"><img src="/logo-mark.svg" alt="SupplySetu logo" /></span>
          <span><strong>SupplySetu</strong><small>Wholesale made simple</small></span>
        </button>
        <nav className="desktop-nav">
          {nav.map(n => <button key={n.id} className={`nav-link nav-${n.id}${page === n.id || (page === "detail" && n.id === "products") ? " active" : ""}`} onClick={() => { setPage(n.id); setToast(""); }}>
            <n.icon size={16} /> {n.label}
          </button>)}
        </nav>
        <div className="top-actions">
          <button className="language" onClick={() => setLang(lang === "bn" ? "en" : "bn")}>{bn ? "বাংলা" : "English"} <ChevronDown size={14}/></button>
          <button className="language sign-in" onClick={() => setPage("account")}>{sessionUser ? sessionUser.name : (bn ? "লগইন" : "Sign in")}</button>
          <button className="icon-button" aria-label="Notifications"><Bell size={18}/></button>
          <button className="mobile-menu" onClick={() => setPage("menu")} aria-label="Open menu"><Menu/></button>
        </div>
      </header>

      {page === "menu" && <section className="panel mobile-nav-panel"><button className="close-button" onClick={() => setPage("home")}><X/></button>{nav.map(n => <button key={n.id} className={`mobile-nav-item nav-${n.id}`} onClick={() => setPage(n.id)}><n.icon size={18}/>{n.label}</button>)}</section>}

      {page === "home" && <>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot"/> BANGLADESH B2B MARKETPLACE</span>
            <h1>{bn ? <>বাংলাদেশের পাইকারি বাজার,<br/><em>এখন এক জায়গায়</em></> : <>Bangladesh wholesale,<br/><em>all in one place</em></>}</h1>
            <p>{bn ? "পাইকারি পণ্য খুঁজুন, দাম তুলনা করুন এবং সহজেই কোটেশন রিকোয়েস্ট পাঠান।" : "Discover wholesale products, compare indicative prices and request quotations with ease."}</p>
            <div className="hero-search">
              <Search size={20}/>
              <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && setPage("products")} placeholder={bn ? "পণ্য খুঁজুন: earbuds, কেটলি, wholesale..." : "Search: earbuds, kettle, wholesale..."}/>
              <button onClick={() => setPage("products")}>{bn ? "খুঁজুন" : "Search"} <ArrowRight size={16}/></button>
            </div>
            <div className="hero-tags"><span>✓ {bn ? "পাইকারি দাম" : "Wholesale pricing"}</span><span>✓ {bn ? "সহজ কোটেশন" : "Easy quotations"}</span><span>✓ {bn ? "গোপনীয়তা সুরক্ষা" : "Privacy-first"}</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
            <div className="hero-card hero-card-main"><div className="hero-card-top"><span className="mini-logo"><img src="/logo-mark.svg" alt="SupplySetu logo" /></span><span className="live-pill">● {bn ? "পাইকারি পণ্য" : "Wholesale goods"}</span></div><div className="hero-boxes"><div className="cube cube-blue"><Package size={48}/></div><div className="cube cube-green"><Store size={42}/></div><div className="cube cube-white"><ShoppingBag size={40}/></div></div><strong>{bn ? "ব্যবসার জন্য স্মার্ট সোর্সিং" : "Smarter sourcing for business"}</strong><small>{bn ? "এক প্ল্যাটফর্মে ক্রেতা ও সরবরাহকারী" : "Buyers and suppliers, connected"}</small></div>
            <div className="floating-stat stat-top"><span className="stat-icon green"><BadgeCheck size={18}/></span><span><b>Verified flow</b><small>{bn ? "অ্যাডমিন রিভিউ" : "Admin reviewed"}</small></span></div>
            <div className="floating-stat stat-bottom"><span className="stat-icon blue"><ChartNoAxesCombined size={18}/></span><span><b>One marketplace</b><small>{bn ? "সহজ পণ্য অনুসন্ধান" : "Easy product discovery"}</small></span></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><strong>4</strong><span>{bn ? "শুরুর ক্যাটাগরি" : "Starting categories"}</span></div>
          <div><strong>Free</strong><span>{bn ? "সাপ্লায়ার প্রোফাইল" : "Supplier profile"}</span></div>
          <div><strong>Hidden</strong><span>{bn ? "সাপ্লায়ারের যোগাযোগের তথ্য" : "Supplier contact details"}</span></div>
          <p>{bn ? "Manufacturer/Importer → Online seller, মাঝে middleman নেই" : "Manufacturer/Importer → Online seller, no middleman"}</p>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">EXPLORE CATEGORIES</span><h2>{bn ? "জনপ্রিয় ক্যাটাগরি" : "Browse categories"}</h2><p>{bn ? "আপনার ব্যবসার প্রয়োজনীয় পণ্য খুঁজে নিন" : "Find products for your business"}</p></div><button className="text-button" onClick={() => setPage("products")}>{bn ? "সব পণ্য" : "All products"} <ArrowRight size={16}/></button></div>
          <div className="category-grid">
            {[
              {name:"Gadgets & Mobile Accessories",bn:"গ্যাজেট ও মোবাইল অ্যাক্সেসরিজ",icon:Smartphone,tint:"blue"},
              {name:"Home & Kitchen",bn:"হোম ও কিচেন",icon:Utensils,tint:"mint"},
              {name:"Beauty Tools",bn:"বিউটি টুলস",icon:Sparkles,tint:"pink"},
              {name:"Winter Fashion",bn:"শীতের ফ্যাশন",icon:ShoppingBag,tint:"blue"}
            ].map(c => <button className="category-card" key={c.name} onClick={() => {setCategory(c.name);setPage("products");}}><span className={`category-icon ${c.tint}`}><c.icon size={24}/></span><span><b>{bn ? c.bn : c.name}</b><small>{bn ? "পণ্য দেখুন" : "Explore products"}</small></span><ArrowRight size={17}/></button>)}
          </div>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">HANDPICKED FOR BUSINESS</span><h2>{bn ? "জনপ্রিয় পাইকারি পণ্য" : "Popular wholesale products"}</h2><p>{bn ? "নমুনা মূল্য ও ন্যূনতম অর্ডার পরিমাণসহ" : "Sample price ranges and minimum order quantities"}</p></div><button className="text-button" onClick={() => setPage("products")}>{bn ? "আরও দেখুন" : "View all"} <ArrowRight size={16}/></button></div>
          <ProductGrid items={catalogProducts.slice(0,8)} bn={bn} onOpen={openProduct}/>
        </section>

                <section className="section" id="wholesale-catalog">
          <div className="section-heading"><div><span className="section-kicker">WHOLESALE CATALOG BANGLADESH</span><h2>{bn ? "পাইকারি পণ্যের ক্যাটালগ — Wholesale Product Bangladesh" : "Wholesale product catalog Bangladesh"}</h2><p>{bn ? "Gadget wholesale, kitchen product wholesale ও beauty tools ও winter fashion wholesale — online seller-দের product sourcing-এর জন্য ১০৩টি পণ্য, MOQ ও demo price range সহ। আসল দাম quotation-এ confirm হবে।" : "103 wholesale products for online sellers in Bangladesh — gadget, kitchen and beauty tools with MOQ and demo price ranges. Real price by quotation."}</p></div></div>
          <ProductGrid items={catalogProducts} bn={bn} onOpen={openProduct}/>
          <p className="seo-note">{bn ? "SupplySetu বাংলাদেশের B2B wholesale marketplace: manufacturer ও China-direct importer থেকে সরাসরি online seller-দের কাছে পাইকারি পণ্য, মাঝে middleman নেই। Paikari bazar-এর gadget, home & kitchen এবং beauty tools পণ্যের জন্য quotation request করুন।" : "SupplySetu is a B2B wholesale marketplace in Bangladesh connecting manufacturers and China-direct importers with online sellers — no middleman. Request a quotation for paikari gadget, home & kitchen and beauty tools products."}</p>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">WINTER DEAL BANGLADESH</span><h2>{bn ? "শীতের পণ্য — এখনই sell হবে" : "Winter essentials — selling now"}</h2><p>{bn ? "Room heater, hot water bag, lint remover সহ শীতের ১৩টি পণ্য, পাইকারি price ও market price সহ" : "13 winter products with paikari and market prices"}</p></div><button className="text-button" onClick={() => setPage("products")}>{bn ? "সব পণ্য" : "All products"} <ArrowRight size={16}/></button></div>
          <ProductGrid items={catalogProducts.filter(p=>Number(p.id)>=31)} bn={bn} onOpen={openProduct}/>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">BUDGET WHOLESALE</span><h2>{bn ? "কম পুঁজিতে শুরু — ৳৫০০-এর নিচে পাইকারি পণ্য" : "Start small — wholesale under ৳500"}</h2><p>{bn ? "ছোট seller-দের জন্য কম দামের পণ্য, MOQ কম, risk কম" : "Low-price products for small sellers"}</p></div></div>
          <ProductGrid items={catalogProducts.filter(p=>[1,7,8,10,17,18,19,20,27,29,32,33,36,38,39,43].includes(Number(p.id)))} bn={bn} onOpen={openProduct}/>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">TRUSTED SUPPLIERS</span><h2>{bn ? "কারা SupplySetu-তে sell করবে" : "Who sells on SupplySetu"}</h2><p>{bn ? "Middleman ছাড়া সরাসরি source থেকে কিনুন" : "Buy direct from the source, no middleman"}</p></div><button className="text-button" onClick={() => setPage("supplier")}>{bn ? "Free supplier profile খুলুন" : "Open free supplier profile"} <ArrowRight size={16}/></button></div>
          <div className="supplier-type-grid">
            {[
              {t:bn?"Manufacturer":"Manufacturer",d:bn?"নিজে product বানায়, factory price-এ sell করে":"Makes the product, sells at factory price"},
              {t:bn?"China Direct Importer":"China Direct Importer",d:bn?"China থেকে সরাসরি আনে, মাঝে agent নেই":"Imports direct from China, no agent in between"},
              {t:bn?"পাইকারি দোকান / Lot Seller":"Wholesale Shop / Lot Seller",d:bn?"Chawkbazar, Gulistan, Motaleb Plaza-র ready stock":"Ready stock from Chawkbazar, Gulistan, Motaleb Plaza"}
            ].map(x=><div className="supplier-type" key={x.t}><span className="category-icon mint"><Store size={22}/></span><b>{x.t}</b><p>{x.d}</p><small>{bn?"Admin review-এর পর profile live হবে, contact তথ্য গোপন থাকবে":"Profile goes live after admin review, contact stays private"}</small></div>)}
          </div>
        </section>

        <section className="requirement-section">
          <div><span className="section-kicker">BUYER REQUIREMENT</span><h2>{bn ? "যে পণ্য খুঁজছেন, পাচ্ছেন না?" : "Can't find the product you need?"}</h2><p>{bn ? "Buyer requirement পাঠান — কোন পণ্য, কত পিস, কোন এলাকায় ডেলিভারি। Admin যাচাই করে supplier-এর কাছ থেকে quotation এনে দেবে।" : "Post a buyer requirement — product, quantity and delivery area. Admin brings you a supplier quotation."}</p></div>
          <button className="primary-button" onClick={() => setPage("account")}>{bn ? "Requirement পাঠান" : "Post requirement"} <ArrowRight size={16}/></button>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">FAQ</span><h2>{bn ? "সাধারণ প্রশ্ন" : "Frequently asked questions"}</h2></div></div>
          <div className="faq-list">
            {[
              {q:bn?"পাইকারি price কি final?":"Is the paikari price final?",a:bn?"না। Website-এর price estimate/demo range, আসল final price supplier quotation-এ confirm হবে।":"No. Website prices are estimate ranges; final price is confirmed by supplier quotation."},
              {q:bn?"MOQ মানে কী?":"What is MOQ?",a:bn?"Minimum Order Quantity — সর্বনিম্ন যত পিস কিনতে হবে। প্রতিটি পণ্যের পাশে MOQ দেওয়া আছে।":"Minimum Order Quantity — shown with every product."},
              {q:bn?"Supplier-এর phone number কেন দেখা যায় না?":"Why is supplier contact hidden?",a:bn?"Supplier-এর পরিচয় ও contact গোপন থাকে। Quotation admin-এর মাধ্যমে আসে, যাতে দাম ও stock যাচাই করা থাকে।":"Supplier identity stays private; quotations come through admin after price and stock checks."},
              {q:bn?"কীভাবে কিনব?":"How do I buy?",a:bn?"পণ্যে click করে পরিমাণ ও ডেলিভারি এলাকা দিয়ে quotation request পাঠান। Admin দাম confirm করে জানাবে।":"Open a product, enter quantity and delivery area, and request a quotation."},
              {q:bn?"Supplier হিসেবে কীভাবে যোগ দেব?":"How do I join as a supplier?",a:bn?"Free supplier profile খুলে পণ্য জমা দিন। Admin approval-এর পর পণ্য catalog-এ দেখা যাবে।":"Open a free supplier profile and submit products for admin approval."}
            ].map(x=><details className="faq-item" key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
          </div>
        </section>

        <section className="section">
          <div className="section-heading"><div><span className="section-kicker">BLOGS & NEWS</span><h2>{bn ? "প্রতিদিনের Blog ও News" : "Daily Blogs & News"}</h2><p>{bn ? "Online seller-দের জন্য পাইকারি পণ্যের গাইড আর বাজারের খবর, প্রতিদিন update" : "Daily wholesale guides and market news for online sellers"}</p></div></div>
          <div className="post-grid">{postsData.slice(0,2).map(post=><button className="post-card" key={post.id} onClick={()=>{setSelectedPost(post);setPage(post.type==="blog"?"blog-detail":"news-detail");}}>{post.image && <img className="post-card-image" src={post.image} alt={post.titleEn} loading="lazy"/>}<span className="post-type">{post.type==="blog"?"Blog":"News"} · {post.date}</span><b>{post.title}</b><p>{post.excerpt}</p><span className="product-link">{bn?"পড়ুন":"Read"} <ArrowRight size={14}/></span></button>)}</div>
        </section>

        <section className="why-section">
          <div><span className="section-kicker">WHY SUPPLYSETU</span><h2>{bn ? "পাইকারি সোর্সিং হোক আরও সহজ" : "Wholesale sourcing, made simpler"}</h2><p>{bn ? "ক্রেতা ও সরবরাহকারীর মাঝে একটি সংগঠিত, স্বচ্ছ এবং সহজ যোগাযোগের অভিজ্ঞতা।" : "A more organized, transparent and simple sourcing experience for buyers and suppliers."}</p></div>
          <div className="benefit-grid"><Benefit icon={<ShieldCheck/>} title={bn?"গোপনীয়তা সুরক্ষা":"Privacy by design"} text={bn?"ক্রেতার কাছে সরবরাহকারীর ব্যক্তিগত তথ্য প্রকাশ করা হয় না।":"Supplier identity and contact details are kept private from buyers."}/><Benefit icon={<ClipboardList/>} title={bn?"কেন্দ্রীয় কোটেশন":"Centralized quotations"} text={bn?"অ্যাডমিন যাচাই করে ক্রেতাকে কোটেশন পাঠান।":"Admin reviews offers and coordinates quotations."}/><Benefit icon={<BadgeCheck/>} title={bn?"অনুমোদিত পণ্য":"Reviewed listings"} text={bn?"পণ্য ও অফার প্রকাশের আগে অ্যাডমিন রিভিউ।":"Listings and offers go through admin review."}/></div>
        </section>
      </>}

      {page === "products" && <section className="page-content">
        <div className={`api-indicator ${apiStatus}`}>{apiStatus === "online" ? (bn ? "লাইভ ডেটাবেজ সংযুক্ত" : "Live database connected") : apiStatus === "offline" ? (bn ? "API সংযোগ নেই — নমুনা পণ্য দেখানো হচ্ছে" : "API offline — showing sample catalog") : (bn ? "ডেটাবেজ সংযোগ হচ্ছে..." : "Connecting to database...")}</div>
        <div className="page-title"><span className="section-kicker">WHOLESALE CATALOG</span><h1>{bn ? "পাইকারি পণ্য খুঁজুন" : "Explore wholesale products"}</h1><p>{bn ? "আপনার ব্যবসার জন্য সঠিক পণ্য ও অফার খুঁজে নিন।" : "Find products and offers for your business."}</p></div>
        <div className="catalog-toolbar"><div className="catalog-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={bn?"পণ্যের নাম দিয়ে সার্চ করুন":"Search products..."}/></div><div className="filter-label"><Filter size={17}/>{bn?"ক্যাটাগরি":"Category"}</div><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c} value={c}>{c==="সব"&&bn?"সব ক্যাটাগরি":c}</option>)}</select><span className="result-count">{filtered.length} {bn?"টি পণ্য":"products"}</span></div>
        <ProductGrid items={filtered} bn={bn} onOpen={openProduct}/>
        {filtered.length===0 && <div className="empty-state"><Search size={34}/><h3>{bn?"কোনো পণ্য পাওয়া যায়নি":"No products found"}</h3><button className="outline-button" onClick={()=>{setQuery("");setCategory("সব")}}>{bn?"ফিল্টার মুছুন":"Clear filters"}</button></div>}
      </section>}

      {page === "detail" && <section className="page-content">
        <button className="back-link" onClick={()=>setPage("products")}>← {bn?"পণ্য তালিকায় ফিরুন":"Back to products"}</button>
        <div className="detail-layout">
          <div className="detail-image"><img src={selected.image} alt={selected.en}/><span className="image-label"><BadgeCheck size={15}/> {bn?"পাইকারি পণ্য":"Wholesale listing"}</span></div>
          <div className="detail-info">
            <span className="section-kicker">{selected.category} · SupplySetu Wholesale</span>
            <h1>{bn?selected.name:selected.en}</h1>
            <p className="detail-en">{selected.en} — {bn?"বাংলাদেশে পাইকারি দামে কিনুন, middleman ছাড়া":"Wholesale in Bangladesh, no middleman"}</p>
            <div className="price-box">
              <div className="price-range">{bn?"পাইকারি price: ":"Paikari price: "}{selected.price}<small> / {bn?"প্রতি পিস":"piece"}</small></div>
              {selected.marketPrice && <p className="market-price">Market price: <b>{selected.marketPrice}</b></p>}
              <small className="price-note">{selected.priceNote || "Demo price — real price by quotation"}</small>
            </div>
            <h3 className="feature-title">{bn?"এই পণ্যে যা পাবেন":"About this product"}</h3>
            <ul className="feature-list">{(selected.features||[]).map(f=><li key={f}><Check size={15}/>{f}</li>)}</ul>
            <div className="spec-table">
              <div><span>{bn?"পণ্যের নাম":"Product"}</span><b>{selected.en}</b></div>
              <div><span>{bn?"ক্যাটাগরি":"Category"}</span><b>{selected.category}</b></div>
              <div><span>MOQ</span><b>{typeof selected.moq === "number" ? `${selected.moq} pcs` : selected.moq}</b></div>
              <div><span>{bn?"কার জন্য":"Best for"}</span><b>{selected.audience || (bn?"Online seller":"Online sellers")}</b></div>
              {selected.location && <div><span>{bn?"Best জায়গা (ভালো price)":"Best place (good price)"}</span><b>{selected.location}</b></div>}
              <div><span>{bn?"স্টক অবস্থা":"Stock status"}</span><b>{selected.stock}</b></div>
              <div><span>{bn?"সরবরাহকারী":"Supplier"}</span><b>{bn?"পরিচয় গোপন — quotation-এ confirm":"Identity private — confirmed by quotation"}</b></div>
            </div>
            <p className="detail-desc">{selected.description}</p>
          </div>
          <aside className="buy-box">
            <div className="buy-price">{selected.price}<small> / {bn?"পিস":"pc"}</small></div>
            {selected.marketPrice && <p className="market-price">Market price: <b>{selected.marketPrice}</b></p>}
            <p className="buy-moq">MOQ: <b>{typeof selected.moq === "number" ? `${selected.moq} pcs` : selected.moq}</b></p>
            {selected.location && <p className="best-location">{bn?"Best জায়গা: ":"Best place: "}<b>{selected.location}</b></p>}
            <div className="quote-form"><h3>{bn?"কোটেশন রিকোয়েস্ট পাঠান":"Request a quotation"}</h3><label>{bn?"পরিমাণ (পিস)":"Quantity (pcs)"}</label><input type="number" min={typeof selected.moq === "number" ? selected.moq : 1} value={quantity} onChange={e=>setQuantity(e.target.value)}/>{typeof selected.moq === "number" && Number(quantity)<selected.moq&&<small className="validation">{bn?`সর্বনিম্ন অর্ডার ${selected.moq} পিস`:`Minimum order is ${selected.moq} pcs`}</small>}<label>{bn?"ডেলিভারি লোকেশন":"Delivery location"}</label><input value={location} onChange={e=>setLocation(e.target.value)}/><button className="primary-button full" disabled={!quantity||(typeof selected.moq === "number" && Number(quantity)<selected.moq)} onClick={requestQuote}>{bn?"কোটেশন রিকোয়েস্ট করুন":"Request quotation"} <Send size={16}/></button>{toast&&<div className="success-message"><Check size={17}/>{toast}</div>}<small className="form-note">{bn?"চূড়ান্ত দাম, স্টক ও ডেলিভারি অ্যাডমিন নিশ্চিত করবেন।":"Final price, stock and delivery are subject to admin confirmation."}</small></div>
          </aside>
        </div>
      </section>}

      {(page === "blogs" || page === "news") && <section className="page-content">
        <div className="page-title"><span className="section-kicker">{page==="blogs"?"SUPPLYSETU BLOGS":"SUPPLYSETU NEWS"}</span><h1>{page==="blogs"?(bn?"Blogs — পাইকারি পণ্যের গাইড":"Blogs — wholesale guides"):(bn?"News — বাজারের খবর":"News — market updates")}</h1><p>{bn?"প্রতিদিন নতুন post update হয়।":"New posts are updated daily."}</p></div>
        <div className="post-grid">{postsData.filter(post=>post.type===(page==="blogs"?"blog":"news")).map(post=><button className="post-card" key={post.id} onClick={()=>{setSelectedPost(post);setPage(post.type==="blog"?"blog-detail":"news-detail");}}>{post.image && <img className="post-card-image" src={post.image} alt={post.titleEn} loading="lazy"/>}<span className="post-type">{post.category} · {post.date}</span><b>{post.title}</b><p>{post.excerpt}</p><span className="product-link">{bn?"পুরোটা পড়ুন":"Read full post"} <ArrowRight size={14}/></span></button>)}</div>
      </section>}

      {(page === "blog-detail" || page === "news-detail") && <section className="page-content">
        <button className="back-link" onClick={()=>setPage(selectedPost.type==="blog"?"blogs":"news")}>← {selectedPost.type==="blog"?"Blogs":"News"}</button>
        <article className="post-article">
          <span className="section-kicker">{selectedPost.type==="blog"?"BLOG":"NEWS"} · {selectedPost.category} · {selectedPost.date}</span>
          <h1>{selectedPost.title}</h1>
          <p className="post-subtitle">{selectedPost.titleEn}</p>
          {selectedPost.image && <img className="post-hero-image" src={selectedPost.image} alt={selectedPost.titleEn}/>}
          {selectedPost.body.map((para,i)=><p key={i}>{para}</p>)}
          {selectedPost.source && <p className="post-source">{bn?"তথ্যসূত্র: ":"Source: "}<a href={selectedPost.source.url} target="_blank" rel="noopener noreferrer">{selectedPost.source.label}</a></p>}
          <p className="post-keywords">{selectedPost.keywords}</p>
          <button className="primary-button" onClick={()=>setPage("products")}>{bn?"পাইকারি পণ্য দেখুন":"See wholesale products"} <ArrowRight size={16}/></button>
        </article>
      </section>}

      {page === "account" && <section className="page-content"><div className="auth-logo"><img src="/logo.svg" alt="SupplySetu — Bangladesh B2B Marketplace" /></div><div className="page-title"><span className="section-kicker">SUPPLYSETU ACCOUNT</span><h1>{bn ? "অ্যাকাউন্টে প্রবেশ করুন" : "Access your account"}</h1><p>{bn ? "Buyer অথবা Supplier হিসেবে নিবন্ধন করুন। Admin account seed configuration থেকে তৈরি হয়।" : "Sign in as a Buyer or Supplier. Admin accounts are created through the seed configuration."}</p></div><div className="auth-panel"><div className="auth-tabs"><button className={authMode==="login"?"active":""} onClick={()=>setAuthMode("login")}>{bn?"লগইন":"Login"}</button><button className={authMode==="register"?"active":""} onClick={()=>setAuthMode("register")}>{bn?"নিবন্ধন":"Register"}</button></div>{authMode==="register"&&<><label>{bn?"আপনার নাম":"Your name"}</label><input value={authName} onChange={e=>setAuthName(e.target.value)} placeholder="Full name"/><label>{bn?"অ্যাকাউন্টের ধরন":"Account type"}</label><select value={authRole} onChange={e=>setAuthRole(e.target.value as any)}><option value="BUYER">Buyer</option><option value="SUPPLIER">Supplier</option></select></>}<label>Email</label><input type="email" value={authEmail} onChange={e=>setAuthEmail(e.target.value)} placeholder="you@example.com"/><label>Password</label><input type="password" value={authPassword} onChange={e=>setAuthPassword(e.target.value)} placeholder="Minimum 8 characters"/><button className="primary-button full" onClick={submitAuth}>{authMode==="login"?(bn?"লগইন করুন":"Sign in"):(bn?"অ্যাকাউন্ট তৈরি করুন":"Create account")}</button>{authError&&<div className="error-message">{authError}</div>}{sessionUser&&<div className="success-message">{sessionUser.name} · {sessionUser.role}<button onClick={logout}>{bn?"লগআউট":"Log out"}</button></div>}</div></section>}

      {page === "buyer" && <Dashboard title={bn?"Buyer Dashboard":"Buyer Dashboard"} subtitle={bn?"আপনার ক্রয় ও কোটেশন কার্যক্রম":"Your purchasing overview"} stats={[["ইনকোয়ারি",String(buyerInquiryRows.length),"blue"],["কোটেশন পেয়েছেন",String(buyerInquiryRows.filter((r:any)=>r.quotations?.length).length),"green"],["অপেক্ষমাণ",String(buyerInquiryRows.filter((r:any)=>!r.quotations?.length).length),"amber"]]}><h3>{bn?"সাম্প্রতিক ইনকোয়ারি":"Recent inquiries"}</h3>{sessionUser?.role !== "BUYER" ? <p>{bn?"Buyer account দিয়ে লগইন করলে আপনার ইনকোয়ারি দেখা যাবে।":"Sign in with a Buyer account to view your inquiries."}</p> : buyerInquiryRows.length ? buyerInquiryRows.map((r)=><DataRow key={r.id} title={r.product?.nameBn||r.product?.name||"Product"} sub={`${r.quantity} pcs · ${new Date(r.createdAt).toLocaleDateString()}${r.quotations?.length ? ` · Quotation: ৳${r.quotations[0].unitPrice}/pc + delivery ৳${r.quotations[0].deliveryCharge}` : ""}`} status={r.status} tone={r.status==="QUOTED"?"green":"amber"}/>) : <p>{bn?"এখনো কোনো ইনকোয়ারি নেই।":"No inquiries yet."}</p>}<button className="primary-button" onClick={()=>setPage("products")}>{bn?"আরও পণ্য খুঁজুন":"Browse products"} <ArrowRight size={16}/></button></Dashboard>}

      {page === "supplier" && <Dashboard title={bn?"Supplier Dashboard":"Supplier Dashboard"} subtitle={bn?"আপনার পণ্য ও অফার পরিচালনা করুন":"Manage your products and offers"} stats={[["ক্যাটাগরি",String(categoriesApi.length || 3),"blue"],["প্রোফাইল","Free","green"],["যোগাযোগ","Hidden","amber"]]}><h3>{bn?"নতুন পণ্য জমা দিন":"Submit a new product"}</h3><div className="supplier-form"><label>{bn?"পণ্যের নাম (English)":"Product name (English)"}</label><input value={supplierProductName} onChange={e=>setSupplierProductName(e.target.value)} placeholder="e.g. Premium Backpack"/><label>{bn?"পণ্যের নাম (বাংলা)":"Product name (Bangla)"}</label><input value={supplierProductNameBn} onChange={e=>setSupplierProductNameBn(e.target.value)} placeholder="ঐচ্ছিক"/><label>{bn?"ক্যাটাগরি":"Category"}</label><select value={supplierCategoryId} onChange={e=>setSupplierCategoryId(e.target.value)}>{categoriesApi.map(c=><option key={c.id} value={c.id}>{bn?(c.nameBn||c.name):c.name}</option>)}</select><div className="form-two"><div><label>{bn?"সর্বনিম্ন মূল্য (৳)":"Minimum price (BDT)"}</label><input type="number" value={supplierPriceMin} onChange={e=>setSupplierPriceMin(e.target.value)}/></div><div><label>{bn?"সর্বোচ্চ মূল্য (৳)":"Maximum price (BDT)"}</label><input type="number" value={supplierPriceMax} onChange={e=>setSupplierPriceMax(e.target.value)}/></div></div><label>MOQ</label><input type="number" value={supplierMoq} onChange={e=>setSupplierMoq(e.target.value)}/><button className="primary-button" onClick={submitSupplierProduct}>{bn?"অনুমোদনের জন্য জমা দিন":"Submit for approval"} <Send size={16}/></button>{toast&&<div className="success-message"><Check size={17}/>{toast}</div>}</div><h3>{bn?"পণ্যের অনুমোদন অবস্থা":"Product approval status"}</h3><p>{bn?"পণ্য জমা দিলে Admin approval-এর পর তা ক্যাটালগে দেখা যাবে।":"Submitted products appear in the catalog after admin approval."}</p></Dashboard>}

      {page === "admin" && <Dashboard title="Admin Dashboard" subtitle={bn?"মার্কেটপ্লেসের সার্বিক নিয়ন্ত্রণ":"Marketplace overview and controls"} stats={[["অপেক্ষমাণ Supplier",String(adminSupplierRows.length),"blue"],["অপেক্ষমাণ পণ্য",String(adminProductRows.length),"green"],["অপেক্ষমাণ অফার",String(adminOfferRows.length),"amber"],["নতুন ইনকোয়ারি",String(adminInquiryRows.length),"slate"]]}><h3>{bn?"Supplier verification queue":"Supplier verification queue"}</h3>{sessionUser?.role!=="ADMIN" ? <p>{bn?"Admin account দিয়ে লগইন করুন।":"Sign in with an Admin account to review suppliers."}</p> : adminSupplierRows.length ? adminSupplierRows.map((r)=><div className="approval-row" key={r.id}><div><b>{r.businessName}</b><small>{r.user?.name} · {r.user?.email}</small></div><div className="approval-actions"><button className="approve-button" onClick={()=>reviewSupplier(r.id,true)}><Check size={14}/> Verify</button><button className="reject-button" onClick={()=>reviewSupplier(r.id,false)}>Reject</button></div></div>) : <p>{bn?"কোনো অপেক্ষমাণ Supplier নেই।":"No suppliers waiting for review."}</p>}<h3>{bn?"পণ্য অনুমোদন":"Product approval queue"}</h3>{sessionUser?.role!=="ADMIN" ? null : adminProductRows.length ? adminProductRows.map((r)=><div className="approval-row" key={r.id}><div><b>{r.nameBn||r.name}</b><small>{r.slug}</small></div><div className="approval-actions"><button className="approve-button" onClick={()=>reviewProduct(r.id,true)}><Check size={14}/> Approve</button><button className="reject-button" onClick={()=>reviewProduct(r.id,false)}>Reject</button></div></div>) : <p>{bn?"কোনো অপেক্ষমাণ পণ্য নেই।":"No products waiting for review."}</p>}<h3>{bn?"পাইকারি অফার অনুমোদন":"Wholesale offer approval queue"}</h3>{sessionUser?.role!=="ADMIN" ? null : adminOfferRows.length ? adminOfferRows.map((r)=><div className="approval-row" key={r.id}><div><b>{r.product?.nameBn||r.product?.name||"Product offer"}</b><small>৳{r.minPrice}–৳{r.maxPrice} · MOQ {r.moq}</small></div><div className="approval-actions"><button className="approve-button" onClick={()=>reviewOffer(r.id,true)}><Check size={14}/> Approve</button><button className="reject-button" onClick={()=>reviewOffer(r.id,false)}>Reject</button></div></div>) : <p>{bn?"কোনো অপেক্ষমাণ অফার নেই।":"No offers waiting for review."}</p>}{toast&&<div className="success-message">{toast}</div>}<h3>{bn?"ক্রেতার কোটেশন রিকোয়েস্ট":"Buyer quotation requests"}</h3>{sessionUser?.role!=="ADMIN" ? null : adminInquiryRows.length ? adminInquiryRows.map((r)=><div className="approval-row" key={r.id}><div><b>{r.product?.nameBn||r.product?.name}</b><small>{r.buyer?.user?.name} · {r.quantity} pcs · {r.deliveryLocation||"Location not specified"}</small><small>{r.buyer?.user?.email}</small></div><div className="quote-admin-actions"><input type="number" min="1" placeholder={bn?"প্রতি পিস মূল্য ৳":"Unit price ৳"} value={quoteInputs[r.id]||""} onChange={e=>setQuoteInputs(v=>({...v,[r.id]:e.target.value}))}/><button className="approve-button" onClick={()=>sendQuotation(r.id)}>Send quote</button></div></div>) : <p>{bn?"কোনো নতুন কোটেশন রিকোয়েস্ট নেই।":"No new quotation requests."}</p>}</Dashboard>}

      <footer className="footer"><div className="footer-brand"><span className="brand-mark"><img src="/logo-mark.svg" alt="SupplySetu logo" /></span><b>SupplySetu</b></div><p>{bn?"বাংলাদেশের ক্রেতা ও পাইকারি সরবরাহকারীদের সংযোগস্থল।":"Connecting wholesale buyers and suppliers across Bangladesh."}</p><div className="footer-bottom"><span>© 2026 SupplySetu. Connected frontend preview.</span><span>{apiStatus === "online" ? (bn?"লাইভ API সংযুক্ত":"Live API connected") : (bn?"API সংযোগ না থাকলে নমুনা ডেটা":"Sample data when API is offline")}</span></div></footer>
    </main>
  );
}

function ProductGrid({items,bn,onOpen}:{items:Product[];bn:boolean;onOpen:(p:Product)=>void}) {
  return <div className="product-grid">{items.map(p=><button className="product-card" key={p.id} onClick={()=>onOpen(p)}><div className="product-image"><img src={p.image} alt={p.en}/><span className="product-badge">Wholesale</span></div><div className="product-body"><span className="product-category">{p.category}</span><b>{bn?p.name:p.en}</b><div className="product-price">{bn?"পাইকারি price: ":"Paikari price: "}{p.price}</div>{p.marketPrice && <div className="market-price">Market price: {p.marketPrice}</div>}<small className="demo-label">{p.priceNote || "Demo price — real price by quotation"}</small>{p.location && <small className="best-location">Best jaga: {p.location}</small>}<div className="product-meta"><span>MOQ: {typeof p.moq === "number" ? `${p.moq} pcs` : p.moq}</span><span className="stock-dot">● {bn?p.stock:"Available"}</span></div><span className="product-link">{bn?"বিস্তারিত দেখুন":"View details"} <ArrowRight size={14}/></span></div></button>)}</div>;
}
function Benefit({icon,title,text}:{icon:React.ReactNode;title:string;text:string}) { return <div className="benefit"><span>{icon}</span><b>{title}</b><p>{text}</p></div>; }
function Dashboard({title,subtitle,stats,children}:{title:string;subtitle:string;stats:string[][];children:React.ReactNode}) { return <section className="page-content dashboard"><div className="page-title"><span className="dashboard-logo"><img src="/logo-mark.svg" alt="SupplySetu logo" /></span><span className="section-kicker">WORKSPACE</span><h1>{title}</h1><p>{subtitle}</p></div><div className="stats-grid">{stats.map(([label,value,tone])=><div className={`stat-card ${tone}`} key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><div className="dashboard-panel">{children}</div></section>; }
function DataRow({title,sub,status,tone}:{title:string;sub:string;status:string;tone:string}) { return <div className="data-row"><div><b>{title}</b><small>{sub}</small></div><span className={`status ${tone}`}>{status}</span></div>; }
