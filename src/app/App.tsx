import { Search, Heart, ShoppingBag, Plus, ArrowDown, ChevronDown, Leaf, Target, Waves, Droplet, Droplets, Sparkles, Layers, MessageCircle, ShieldCheck, Menu, X, Instagram, Mail } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import bgImage from "../imports/image-2.png";
import valImgNature from "../imports/ChatGPT_Image_May_15__2026__08_55_04_PM.png";
import valImgAesthetician from "../imports/ChatGPT_Image_May_15__2026__09_00_18_PM.png";
import valImgClinical from "../imports/ChatGPT_Image_May_15__2026__08_59_26_PM.png";
import valImgEverySkin from "../imports/ChatGPT_Image_May_15__2026__08_57_58_PM.png";
import sciImg1 from "../imports/Untitled.png";
import sciImg2 from "../imports/ChatGPT_Image_May_16__2026__01_34_20_PM.png";
import sciImg3 from "../imports/ChatGPT_Image_May_16__2026__01_33_01_PM.png";
import botanicalBgFull from "../imports/untitled_Topaz_Image_Upscale_2026-05-16_11-00-42-1.png";
import mobileHeroBg from "../imports/ChatGPT_Image_May_16__2026__06_41_04_PM.png";
import everySkinBg from "../imports/untitled_Topaz_Image_Upscale_2026-05-16_11-41-42-1.png";
import practiceImg from "../imports/untitled_Topaz_Image_Upscale_2026-05-16_12-56-39.png";
import treatmentBg from "../imports/untitled_Topaz_Image_Upscale_2026-05-16_13-45-29.png";
import reviewImg1 from "../imports/ChatGPT_Image_May_16__2026__05_09_37_PM.png";
import reviewImg2 from "../imports/ChatGPT_Image_May_16__2026__05_10_07_PM.png";
import reviewImg3 from "../imports/ChatGPT_Image_May_16__2026__05_11_04_PM.png";
import newsletterBg from "../imports/untitled_Topaz_Image_Upscale_2026-05-16_14-30-20.png";
import logoSA from "../imports/ChatGPT_Image_May_16__2026__05_58_45_PM.png";

const REVIEWS = [
  { text: "Clients immediately notice calmer, more balanced skin after treatments.", author: "Jenna R.", subtitle: "Happy Customer", image: reviewImg1 },
  { text: "My clients love how their skin keeps improving long after they leave my room.", author: "Melissa T.", subtitle: "Aesthetician", image: reviewImg2 },
  { text: "I trust Skin Aligned for my most sensitive and post-procedure clients. The results speak for themselves.", author: "Ashley P.", subtitle: "Aesthetician", image: reviewImg3 }
];

const HeroBtn = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <button className={`group relative bg-[#2D3436] text-white rounded-sm text-sm font-light shadow-md overflow-hidden px-8 py-3 ${className}`}>
    <span className="absolute left-1/2 top-1/2 block w-[300%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-white scale-0 transition-transform duration-700 ease-in-out group-hover:duration-1000 group-hover:scale-100" />
    <span className="relative z-10 transition-colors duration-700 ease-in-out group-hover:duration-1000 group-hover:text-[#2D3436]">{children}</span>
  </button>
);

export default function App() {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hideNav, setHideNav] = useState(false);

  const nextReview = () => setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  const prevReview = () => setActiveReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const topValue = useTransform(scrollYProgress, [0, 1], ["0vh", "7.5vh"]);
  const leftValue = useTransform(scrollYProgress, [0, 1], ["0vw", "2vw"]);
  const leftWidth = useTransform(scrollYProgress, [0, 1], ["100vw", "47vw"]);
  const leftHeight = useTransform(scrollYProgress, [0, 1], ["100vh", "85vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0px", "32px"]);
  const rightRight = useTransform(scrollYProgress, [0, 1], ["-49vw", "2vw"]);
  const rightOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHideNav(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const navLinks = ["Our Story", "Collection", "Ingredients", "Journal", "Contact"];

  return (
    <div className="text-[#2D3436] selection:bg-[#2D3436] selection:text-white bg-[#F9F7F6]" style={{ fontFamily: '"Manrope", sans-serif' }}>

      {/* ── NAVBAR ── */}
      <motion.nav
        animate={{ opacity: hideNav ? 0 : 1, filter: hideNav ? "blur(10px)" : "blur(0px)", y: hideNav ? -12 : 0 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
        className="fixed top-3 left-3 right-3 md:top-6 md:left-24 md:right-24 bg-white text-black rounded-lg h-14 flex items-center justify-between px-4 md:px-6 z-50 shadow-sm"
      >

        {/* Desktop left links */}
        <div className="hidden md:flex items-center gap-6 text-[13px] font-normal tracking-wide">
          {navLinks.map((link) => (
            <div key={link} className="cursor-pointer hover:opacity-70 transition-opacity text-gray-500">{link}</div>
          ))}
        </div>

        {/* Mobile: hamburger on left */}
        <button className="md:hidden p-2 -ml-1 text-[#2D3436]" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu">
          <Menu size={22} strokeWidth={1.5} />
        </button>

        {/* Logo — always centered */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <img src={logoSA} alt="Skin Aligned" className="h-9 md:h-10 w-auto object-contain" />
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-3 md:gap-5 text-black">
          <Search size={18} strokeWidth={1.5} className="cursor-pointer hover:opacity-70 transition-opacity" />
          <div className="relative cursor-pointer hover:opacity-70 transition-opacity">
            <Heart size={18} strokeWidth={1.5} />
            <div className="absolute -top-0.5 -right-1 bg-orange-400 w-2 h-2 rounded-full border border-white" />
          </div>
          <ShoppingBag size={18} strokeWidth={1.5} className="cursor-pointer hover:opacity-70 transition-opacity" />
          <img
            src="https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHBvcnRyYWl0JTIwcHJvZmlsZSUyMHBpY3R1cmUlMjBuYXR1cmFsfGVufDF8fHx8MTc3ODg2MjEwNnww&ixlib=rb-4.1.0&q=80&w=400"
            alt="Avatar"
            className="w-8 h-8 rounded-full object-cover cursor-pointer hidden sm:block"
          />
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[60] md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              key="drawer"
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[70] flex flex-col p-8 md:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between mb-10">
                <img src={logoSA} alt="Skin Aligned" className="h-10 w-auto object-contain" />
                <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X size={22} strokeWidth={1.5} className="text-[#2D3436]" />
                </button>
              </div>
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <div key={link} className="text-[16px] font-light text-[#2D3436] cursor-pointer border-b border-[#F0EFEA] pb-4" onClick={() => setMobileMenuOpen(false)}>
                    {link}
                  </div>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-4 text-[#5a6265]">
                <Instagram size={18} strokeWidth={1.5} />
                <Mail size={18} strokeWidth={1.5} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── HERO ── */}
      <div className="h-screen flex flex-col relative overflow-hidden md:bg-cover md:bg-no-repeat md:bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
        <img src={mobileHeroBg} alt="" className="md:hidden absolute inset-0 w-full h-full object-cover object-center z-0" />
        <main className="flex-1 flex flex-col justify-start md:justify-center px-6 sm:px-12 md:px-24 pt-24 md:pt-0 pb-20 md:pb-32 relative z-10">
          <div className="max-w-2xl md:-mt-16">
            <h1 className="text-[3.25rem] sm:text-6xl md:text-[5rem] leading-[1.05] font-light tracking-tight mb-2 text-[#2D3436] uppercase">
              Balanced.
            </h1>
            <h2 className="text-[2rem] sm:text-4xl md:text-[3.85rem] leading-none font-light tracking-tight mb-6 text-[#2D3436]">
              Skin begins here.
            </h2>
            <p className="text-[#2D3436] text-sm md:text-[15px] font-light max-w-[420px] leading-relaxed mb-8">
              Aesthetician-grade skincare rooted in nature and refined by science to support your skin's natural balance at every stage.
            </p>
            <HeroBtn>Shop now</HeroBtn>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <ArrowDown size={12} strokeWidth={1.5} className="text-[#9BA4AD]" />
          </div>
        </main>
      </div>

      {/* ── VALUES IMAGERY ROW ── */}
      <section className="py-16 md:py-24 px-6 md:px-24 bg-[#F9F7F6]">
        <div className="max-w-[1400px] mx-auto text-center mb-12 md:mb-16 flex flex-col items-center gap-3">
          <span className="text-[12px] md:text-[13px] uppercase tracking-[0.2em] font-medium text-[#2D3436]">Every formula</span>
          <h2 className="text-[#2D3436] text-2xl sm:text-3xl md:text-[3.5rem] leading-tight font-light tracking-tight max-w-4xl mx-auto">
            Elevate your skincare experience with our premium formulations.
          </h2>
        </div>

        {/* Desktop row */}
        <div className="max-w-[1400px] mx-auto hidden md:flex flex-row justify-between relative">
          {[
            { src: valImgNature, label: "Rooted in Nature" },
            { src: valImgAesthetician, label: "Aesthetician Grade" },
            { src: valImgClinical, label: "Clinically Inspired" },
            { src: valImgEverySkin, label: "Made for Every Skin" },
          ].map((item, i, arr) => (
            <div key={item.label} className="flex-1 flex flex-col items-center gap-8 group cursor-pointer relative pt-4">
              {i < arr.length - 1 && (
                <div className="w-[1px] bg-gradient-to-b from-transparent via-[#D6D0CD] to-transparent h-full absolute right-0 top-0" />
              )}
              <div className="w-[200px] h-[200px] rounded-full overflow-hidden shadow-sm">
                <img src={item.src} alt={item.label} className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110" />
              </div>
              <h3 className="text-[12px] font-semibold tracking-[0.15em] uppercase text-[#2D3436] text-center">{item.label}</h3>
            </div>
          ))}
        </div>

        {/* Mobile 2-col grid */}
        <div className="max-w-[1400px] mx-auto grid md:hidden grid-cols-2 gap-10">
          {[
            { src: valImgNature, label: "Rooted in Nature" },
            { src: valImgAesthetician, label: "Aesthetician Grade" },
            { src: valImgClinical, label: "Clinically Inspired" },
            { src: valImgEverySkin, label: "Made for Every Skin" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-5 group cursor-pointer">
              <div className="w-[140px] h-[140px] rounded-full overflow-hidden shadow-sm">
                <img src={item.src} alt={item.label} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#2D3436] text-center">{item.label}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ── CARDS SECTION ── */}
      <section className="py-16 md:py-20 px-6 md:px-24 bg-[#F9F7F6]">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 md:mb-16 gap-6">
            <div>
              <span className="text-[11px] md:text-[12px] uppercase tracking-[0.25em] font-medium text-[#9BA4AD] block mb-4">
                Explore the diversity of life
              </span>
              <h2 className="text-[#2D3436] text-2xl sm:text-3xl md:text-[3.5rem] leading-tight font-light tracking-tight max-w-xl">
                From first conversation to market launch
              </h2>
            </div>
            <HeroBtn className="shrink-0 text-[11px] uppercase tracking-[0.2em]">Explore Now</HeroBtn>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {[
              { img: sciImg1, title: "The Science of Skin Alignment", body: "Healthy skin communicates. Our formulas are developed with intelligent botanical compounds that help support your skin's natural balance, hydration, and resilience at every stage." },
              { img: sciImg3, title: "Rooted in Science. Driven by Performance.", body: null },
              { img: sciImg2, title: "Balance is Beautiful", body: "When your skin is balanced and aligned, it can perform at its best — stronger barrier, clearer tone, lasting glow." },
            ].map((card) => (
              <div key={card.title} className="relative group cursor-pointer overflow-hidden rounded-sm bg-[#F9F7F6]">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute bottom-0 left-0 right-0 px-6 pt-6 pb-8 z-10 h-[195px]">
                    <h3 className="text-[#2D3436] text-base md:text-lg font-light leading-snug mb-2">{card.title}</h3>
                    {card.body ? (
                      <p className="text-[#2D3436] text-[13px] font-light leading-relaxed">{card.body}</p>
                    ) : (
                      <div className="flex flex-col gap-1.5">
                        <p className="text-[#2D3436] text-[13px] font-light leading-relaxed">
                          Aesthetician Formulated <span className="mx-1 text-[#E8C547]">&bull;</span> Minimal by Choice
                        </p>
                        <p className="text-[#2D3436] text-[13px] font-light leading-relaxed">
                          Clinically Inspired <span className="mx-1 text-[#E8C547]">&bull;</span> Made with Purpose
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTANICAL / EVERY SKIN — Desktop parallax, Mobile static ── */}

      {/* Desktop parallax version */}
      <div ref={containerRef} className="hidden md:block h-[200vh] bg-[#F9F7F6] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#F9F7F6]">
          <motion.div
            style={{ position: 'absolute', top: topValue, left: leftValue, width: leftWidth, height: leftHeight, borderRadius }}
            className="overflow-hidden bg-[#EBEAE5] z-10 shadow-lg"
          >
            <div className="absolute inset-0 w-full h-full z-0">
              <img src={botanicalBgFull} alt="Botanical" className="absolute w-full h-[110%] -top-[10%] object-cover object-[35%_60%]" />
            </div>
            <div className="absolute inset-0 min-w-[100vw] h-full z-10 pointer-events-none">
              <div className="max-w-[1400px] mx-auto px-24 relative z-10 flex w-full h-full items-center pointer-events-auto">
                <div className="w-1/2 pr-12 py-20 flex flex-col justify-center">
                  <span className="text-[12px] uppercase tracking-[0.25em] font-medium text-[#7D8489] mb-4">Intelligent Botanical Support</span>
                  <h2 className="text-[#2D3436] text-[3.5rem] leading-[1.1] font-light tracking-tight max-w-xl mb-8">Intelligent<br />Botanical Support</h2>
                  <p className="text-[#2D3436] text-[15px] font-light leading-relaxed max-w-[400px] mb-16">
                    Bioactive plant compounds interact with receptors in the skin to help support balance where it's needed most.
                  </p>
                  <div className="flex justify-between items-start max-w-[400px] relative">
                    <div className="absolute top-[21px] left-12 right-12 h-[1px] border-t-[1.5px] border-dotted border-[#A0A6AB] -z-10" />
                    {[
                      { icon: <Leaf size={18} strokeWidth={1.5} />, label: "Bioactive Plant\nCompounds" },
                      { icon: <Target size={18} strokeWidth={1.5} />, label: "Interact With\nReceptors" },
                      { icon: <Waves size={18} strokeWidth={1.5} />, label: "Support Skin\nBalance" },
                    ].map((item) => (
                      <div key={item.label} className="flex flex-col items-center text-center gap-4 w-[110px]">
                        <div className="w-[42px] h-[42px] rounded-full bg-[#E5E4E0] flex items-center justify-center text-[#4A5568]">{item.icon}</div>
                        <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-[#2D3436] leading-snug whitespace-pre-line">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ position: 'absolute', top: topValue, right: rightRight, width: "47vw", height: leftHeight, borderRadius, opacity: rightOpacity }}
            className="overflow-hidden bg-[#F0EFEA] shadow-lg z-20"
          >
            <div className="absolute inset-0 w-full h-full z-0">
              <img src={everySkinBg} alt="Every Skin" className="w-full h-full object-cover object-center" />
            </div>
            <div className="absolute inset-0 flex flex-col px-20 pb-10 z-10">
              <div className="flex-1 w-full max-w-[420px] mx-auto flex flex-col justify-center">
                <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#7D8489] mb-4">MADE FOR</span>
                <h2 className="text-[#2D3436] text-[3.5rem] leading-[1.1] font-light tracking-tight mb-6">Every Skin<br />Journey</h2>
                <p className="text-[#4A5568] text-[15px] font-light leading-relaxed max-w-[340px] mb-8">
                  Thoughtfully formulated to support your skin at every stage, through every shift.
                </p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-5 pt-4">
                  {[
                    { icon: <Droplet size={18} strokeWidth={1.5} />, label: "Dry" },
                    { icon: <Droplets size={18} strokeWidth={1.5} />, label: "Oily" },
                    { icon: <Leaf size={18} strokeWidth={1.5} />, label: "Sensitive" },
                    { icon: <Waves size={18} strokeWidth={1.5} />, label: "Reactive" },
                    { icon: <Sparkles size={18} strokeWidth={1.5} />, label: "Mature" },
                    { icon: <Plus size={18} strokeWidth={1.5} />, label: "Post-Treatment" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center py-2.5 border-b border-[#D6D0CD]/60 cursor-pointer group">
                      <div className="w-[42px] h-[42px] rounded-full bg-[#E5E4E0] flex items-center justify-center text-[#4A5568] mr-4 shrink-0 transition-colors group-hover:bg-[#d8d7d3]">{item.icon}</div>
                      <span className="text-[#2D3436] font-light text-[15px] flex-1 truncate">{item.label}</span>
                      <Plus size={16} strokeWidth={1.5} className="text-[#7D8489] transition-transform group-hover:rotate-90 shrink-0 ml-1" />
                    </div>
                  ))}
                </div>
                <div className="flex items-start mt-6 group cursor-pointer">
                  <div className="w-[42px] h-[42px] rounded-full bg-[#E5E4E0] flex items-center justify-center text-[#4A5568] mr-5 shrink-0 transition-colors group-hover:bg-[#d8d7d3]">
                    <Leaf size={18} strokeWidth={1.5} />
                  </div>
                  <p className="text-[#7D8489] text-[13px] font-light leading-relaxed max-w-[280px] mt-1">
                    Clean, clinical, and conscious care — rooted in botanicals, backed by science.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile static version of the two panels */}
      <div className="md:hidden bg-[#F9F7F6]">
        {/* Botanical Support */}
        <div className="overflow-hidden rounded-2xl mx-4 mb-4 shadow-md">
          <img src={botanicalBgFull} alt="Botanical" className="w-full h-[220px] object-cover object-[35%_60%]" />
          <div className="bg-[#EBEAE5] px-7 pt-6 pb-8">
            <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#7D8489] mb-3 block">Intelligent Botanical Support</span>
            <h2 className="text-[#2D3436] text-[2rem] leading-[1.1] font-light tracking-tight mb-4">Intelligent<br />Botanical Support</h2>
            <p className="text-[#2D3436] text-[14px] font-light leading-relaxed mb-6">
              Bioactive plant compounds interact with receptors in the skin to help support balance where it's needed most.
            </p>
            <div className="flex justify-between items-start relative">
              <div className="absolute top-[21px] left-10 right-10 h-[1px] border-t border-dotted border-[#A0A6AB]" />
              {[
                { icon: <Leaf size={16} strokeWidth={1.5} />, label: "Bioactive\nPlant" },
                { icon: <Target size={16} strokeWidth={1.5} />, label: "Interact\nReceptors" },
                { icon: <Waves size={16} strokeWidth={1.5} />, label: "Support\nBalance" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center text-center gap-3 w-[90px]">
                  <div className="w-[40px] h-[40px] rounded-full bg-[#E5E4E0] flex items-center justify-center text-[#4A5568]">{item.icon}</div>
                  <span className="text-[9px] font-semibold tracking-[0.08em] uppercase text-[#2D3436] leading-snug whitespace-pre-line">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Every Skin Journey */}
        <div className="relative overflow-hidden rounded-2xl mx-4 mb-4 shadow-md">
          <img src={everySkinBg} alt="Every Skin" className="w-full h-[420px] object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F0EFEA]/95 via-[#F0EFEA]/60 to-transparent flex flex-col justify-end px-7 pb-8 pt-32">
            <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#7D8489] mb-2">MADE FOR</span>
            <h2 className="text-[#2D3436] text-[2rem] leading-[1.1] font-light tracking-tight mb-3">Every Skin<br />Journey</h2>
            <p className="text-[#4A5568] text-[14px] font-light leading-relaxed mb-5">
              Thoughtfully formulated to support your skin at every stage, through every shift.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {["Dry", "Oily", "Sensitive", "Reactive", "Mature", "Post-Treatment"].map((label) => (
                <div key={label} className="flex items-center border-b border-[#D6D0CD]/60 pb-2">
                  <span className="text-[#2D3436] font-light text-[14px]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── AESTHETICIAN GRADE ── */}
      <section className="w-full flex flex-col md:flex-row min-h-[auto] md:min-h-screen bg-[#F9F7F6]">
        <div className="w-full md:w-1/2 relative h-[55vw] md:h-auto min-h-[280px]">
          <img src={practiceImg} alt="Aesthetician Practice" className="absolute inset-0 w-full h-full object-cover scale-x-[-1]" />
        </div>
        <div className="w-full md:w-1/2 flex items-center p-8 sm:p-12 md:p-24 bg-[#F9F7F6]">
          <div className="w-full max-w-[480px]">
            <span className="text-[#7D8489] text-[11px] md:text-[12px] uppercase tracking-[0.25em] font-medium mb-5 block">
              Aesthetician Grade. Trusted Every Day.
            </span>
            <h2 className="text-[#2D3436] text-3xl sm:text-4xl md:text-[3.25rem] leading-[1.1] font-light tracking-tight mb-6 md:mb-8">
              Formulated<br />Through Practice.
            </h2>
            <p className="text-[#4A5568] text-[14px] md:text-[15px] font-light leading-relaxed mb-10 md:mb-12 max-w-[420px]">
              Every Skin Aligned formula is used and tested in real treatment rooms for a minimum of six months before it earns a place in your routine.
            </p>
            <HeroBtn>A Standard, Not a Trend</HeroBtn>
          </div>
        </div>
      </section>

      {/* ── WHY PROFESSIONALS TRUST ── */}
      <section className="py-16 md:py-24 px-6 md:px-24 bg-[#F9F7F6]">
        <div className="max-w-[1400px] mx-auto border-t border-[#E5E4E0] pt-16 md:pt-24">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-[#2D3436] text-2xl sm:text-3xl md:text-[3.5rem] leading-tight font-light tracking-tight max-w-4xl mx-auto">
              Why professionals trust Skin Aligned
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-16 max-w-5xl mx-auto">
            {[
              { icon: <Layers size={26} strokeWidth={1.5} />, title: "COMPATIBILITY", body: "Formulas are designed to work seamlessly together and with professional treatments." },
              { icon: <Plus size={26} strokeWidth={1.5} />, title: "SUPPORT", body: "Calms, nourishes, and supports the skin barrier after procedures." },
              { icon: <MessageCircle size={26} strokeWidth={1.5} />, title: "TESTING", body: "Every formula is tested on diverse skin types in real treatment rooms." },
              { icon: <Leaf size={26} strokeWidth={1.5} />, title: "APPROVED", body: "Gently yet effective formulas that respect the skin's natural balance." },
              { icon: <ShieldCheck size={26} strokeWidth={1.5} />, title: "PROVEN", body: "Only released after a minimum of six months of hands-on use." },
            ].map((item, index, arr) => (
              <div key={item.title} className={`flex flex-col items-center text-center gap-3 md:gap-4 group cursor-pointer${index === arr.length - 1 && arr.length % 2 !== 0 ? ' col-span-2 md:col-span-1' : ''}`}>
                <div className="w-[52px] h-[52px] md:w-[60px] md:h-[60px] rounded-full bg-[#E5E4E0] flex items-center justify-center text-[#4A5568] transition-colors group-hover:bg-[#d8d7d3] mb-1">
                  {item.icon}
                </div>
                <h3 className="text-[11px] md:text-[12px] font-semibold tracking-[0.1em] uppercase text-[#2D3436] leading-snug">{item.title}</h3>
                <p className="text-[#4A5568] text-[13px] md:text-[15px] font-light leading-relaxed max-w-[200px]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TREATMENT ROOM TO HOME ── */}
      <section className="w-full relative min-h-[auto] flex items-center justify-start py-20 md:py-32">
        <div className="absolute inset-0 z-0">
          <img src={treatmentBg} alt="Treatment Room" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 md:px-24">
          <div className="w-full max-w-[520px] bg-white/70 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none rounded-2xl md:rounded-none p-7 md:p-0">
            <span className="text-[#7D8489] text-[11px] md:text-[12px] uppercase tracking-[0.25em] font-medium mb-5 block">
              Formulated Through Practice
            </span>
            <h2 className="text-[#2D3436] text-3xl sm:text-4xl md:text-[3.25rem] leading-[1.1] font-light tracking-tight mb-6 md:mb-8">
              From Treatment Room to Home
            </h2>
            <p className="text-[#4A5568] text-[14px] md:text-[15px] font-light leading-relaxed mb-8 md:mb-10">
              Our products are born in the treatment room — where results matter most. Once a formula consistently delivers visible, healthy outcomes for our clients, it becomes available for their daily rituals at home.
            </p>
            <div className="flex flex-col gap-4 mb-8 md:mb-10">
              {[
                { text: "Used in treatments by professionals", icon: <Sparkles size={17} strokeWidth={1.5} /> },
                { text: "Tested and refined over 6+ months", icon: <Target size={17} strokeWidth={1.5} /> },
                { text: "Real client feedback drives every detail", icon: <MessageCircle size={17} strokeWidth={1.5} /> },
                { text: "Only then is it made for you.", icon: <Heart size={17} strokeWidth={1.5} /> },
              ].map((step, idx) => (
                <div key={idx} className="flex items-center group">
                  <div className="w-[40px] h-[40px] rounded-full bg-[#E5E4E0] flex items-center justify-center text-[#4A5568] mr-4 shrink-0 transition-colors group-hover:bg-[#d8d7d3]">
                    {step.icon}
                  </div>
                  <span className="text-[#2D3436] text-[14px] md:text-[15px] font-light">{step.text}</span>
                </div>
              ))}
            </div>
            <HeroBtn>Discover the Standard</HeroBtn>
          </div>
        </div>
      </section>

      {/* ── CUSTOMER REVIEWS ── */}
      <section className="w-full bg-[#F9F7F6] pt-16 md:pt-32 pb-12 md:pb-16 border-t border-[#EAE5E0]">
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-10 md:gap-16 lg:gap-32">

          {/* Left column */}
          <div className="w-full md:w-[35%] lg:w-[28%] flex flex-col">
            <h3 className="text-[#2D3436] text-[12px] font-medium mb-5">Customer Reviews.</h3>

            {/* On mobile: image sits inline, nav buttons inline with it */}
            <div className="flex items-center justify-between md:block">
              <button onClick={prevReview} className="w-11 h-11 md:w-14 md:h-14 md:mb-8 rounded-full border border-[#D5D0CB] flex items-center justify-center text-[#7D8489] hover:bg-[#EAE5E0] transition-colors shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              </button>

              <div className="w-[100px] h-[100px] md:w-[200px] md:h-[200px] rounded-full overflow-hidden mb-0 md:mb-4 relative shrink-0">
                <AnimatePresence mode="wait">
                  <motion.img key={activeReviewIndex} src={REVIEWS[activeReviewIndex].image} alt={REVIEWS[activeReviewIndex].author}
                    className="w-full h-full object-cover absolute inset-0"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                  />
                </AnimatePresence>
              </div>

              <button onClick={nextReview} className="w-11 h-11 md:hidden rounded-full bg-[#2D3436] flex items-center justify-center text-white shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>

            <div className="hidden md:flex justify-between items-center text-[11px] text-[#2D3436] font-medium mt-4">
              <AnimatePresence mode="wait">
                <motion.span key={activeReviewIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {REVIEWS[activeReviewIndex].subtitle}
                </motion.span>
              </AnimatePresence>
              <span>2026©</span>
            </div>
          </div>

          {/* Right column */}
          <div className="w-full md:w-[65%] lg:w-[72%] flex flex-col pt-2 md:pt-12">
            <div className="relative pl-10 md:pl-20 mb-auto">
              <div className="absolute top-0 left-0 text-[#2D3436] text-6xl md:text-[5.5rem] font-serif leading-none -mt-3 md:-mt-6">"</div>
              <AnimatePresence mode="wait">
                <motion.p key={activeReviewIndex}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}
                  className="text-[#2D3436] text-[1.4rem] sm:text-[1.75rem] md:text-[2.75rem] leading-[1.2] font-medium tracking-tight mb-8 md:mb-12 max-w-[850px] min-h-[80px] md:min-h-[120px]"
                >
                  {REVIEWS[activeReviewIndex].text}
                </motion.p>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.div key={activeReviewIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                  className="flex items-center text-[#4A5568] text-[14px] md:text-[15px]"
                >
                  <span className="w-7 h-[1px] bg-[#7D8489] mr-3" />
                  {REVIEWS[activeReviewIndex].author}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-row items-end justify-between md:justify-end gap-8 md:gap-12 mt-10 md:mt-24">
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex -space-x-2">
                    {[reviewImg1, reviewImg2, reviewImg3].map((img, i) => (
                      <img key={i} src={img} alt="User" className="w-9 h-9 rounded-full border-2 border-[#F9F7F6] object-cover" />
                    ))}
                  </div>
                  <span className="text-[13px] font-semibold text-[#2D3436]">+1k</span>
                </div>
                <p className="text-[#7D8489] text-[11px] leading-[1.6]">They trusted us with their skin,<br />We're ready whenever you are.</p>
              </div>
              <button onClick={nextReview} className="hidden md:flex w-14 h-14 rounded-full bg-[#2D3436] items-center justify-center text-white hover:bg-[#3f4749] transition-colors shrink-0 mb-1">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="w-full relative min-h-[70vh] md:h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={newsletterBg} alt="Stay in Alignment" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 md:px-8 flex flex-col items-center text-center text-white py-20 md:pt-10">
          <h2 className="text-[2.25rem] sm:text-[2.75rem] md:text-[4.5rem] leading-[1.05] font-light tracking-tight mb-4 md:mb-5 text-white">
            Stay in Alignment.
          </h2>
          <p className="text-[13px] md:text-[15px] font-light max-w-[380px] mx-auto mb-8 md:mb-10 leading-relaxed text-white">
            Skincare insights, rituals, and expert guidance.
          </p>
          <div className="w-full max-w-[480px] bg-[#2D3436] p-1.5 rounded-lg flex items-center shadow-lg mx-auto">
            <input type="email" placeholder="Your Email"
              className="flex-1 bg-transparent text-white placeholder-[#9BA4AD] text-[13px] px-4 md:px-5 outline-none font-light min-w-0" />
            <button className="group relative bg-white text-[#2D3436] px-5 md:px-6 py-3 rounded-md text-[12px] md:text-[13px] font-medium flex items-center gap-2 shrink-0 overflow-hidden">
              <span className="absolute left-1/2 top-1/2 block w-[300%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2D3436] scale-0 transition-transform duration-700 ease-in-out group-hover:duration-1000 group-hover:scale-100" />
              <span className="relative z-10 transition-colors duration-700 ease-in-out group-hover:duration-1000 group-hover:text-white">Subscribe</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="w-full bg-[#F9F7F6] px-6 md:px-8 py-14 md:py-24 text-[#2D3436] border-t border-gray-200">
        <div className="max-w-[1120px] mx-auto">

          {/* Top: logo + tagline full width on mobile */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-10 md:gap-0 md:grid md:grid-cols-12 md:gap-8">

            <div className="sm:flex-none md:col-span-3 md:pr-8">
              <div className="mb-6">
                <img src={logoSA} alt="Skin Aligned" className="h-14 md:h-16 w-auto object-contain" />
              </div>
              <p className="text-[13px] leading-[1.6] font-semibold text-[#2D3436] tracking-wide">
                BALANCED SKIN.<br />CONFIDENT YOU.
              </p>
            </div>

            {/* Links grid — 2 cols on mobile, 4 cols on desktop */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:contents gap-10 md:gap-0 flex-1">

              <div className="md:col-span-2">
                <h4 className="font-bold text-[11px] tracking-[0.15em] mb-5 text-[#2D3436]">SHOP</h4>
                <ul className="flex flex-col gap-3">
                  {["All Products", "Hydroglass", "Hydrolume", "Total Alignment Kit"].map((item) => (
                    <li key={item}><a href="#" className="text-[13px] md:text-[14px] text-[#5a6265] hover:text-[#2D3436] transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-3">
                <h4 className="font-bold text-[11px] tracking-[0.15em] mb-5 text-[#2D3436]">OUR PHILOSOPHY</h4>
                <ul className="flex flex-col gap-3">
                  {["Our Philosophy", "The Science", "Professional"].map((item) => (
                    <li key={item}><a href="#" className="text-[13px] md:text-[14px] text-[#5a6265] hover:text-[#2D3436] transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2">
                <h4 className="font-bold text-[11px] tracking-[0.15em] mb-5 text-[#2D3436]">SUPPORT</h4>
                <ul className="flex flex-col gap-3">
                  {["FAQ", "Shipping & Returns", "Contact"].map((item) => (
                    <li key={item}><a href="#" className="text-[13px] md:text-[14px] text-[#5a6265] hover:text-[#2D3436] transition-colors">{item}</a></li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-2">
                <h4 className="font-bold text-[11px] tracking-[0.15em] mb-5 text-[#2D3436]">CONNECT</h4>
                <div className="flex items-center gap-4 text-[#5a6265]">
                  <a href="#" className="hover:text-[#2D3436] transition-colors" aria-label="Instagram"><Instagram className="w-5 h-5" strokeWidth={1.5} /></a>
                  <a href="#" className="hover:text-[#2D3436] transition-colors" aria-label="TikTok">
                    <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                  <a href="#" className="hover:text-[#2D3436] transition-colors" aria-label="Email"><Mail className="w-5 h-5" strokeWidth={1.5} /></a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 md:mt-16 pt-6 border-t border-[#E5E4E0] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <p className="text-[11px] text-[#9BA4AD]">© 2026 Skin Aligned. All rights reserved.</p>
            <div className="flex gap-5 text-[11px] text-[#9BA4AD]">
              <a href="#" className="hover:text-[#2D3436] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#2D3436] transition-colors">Terms of Use</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
