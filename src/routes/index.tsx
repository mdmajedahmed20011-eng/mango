import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import {
  Check, ShieldCheck, Leaf, Truck, Sprout, Facebook, MessageCircle, Plus, Minus, ArrowRight,
  Star, Flame, Clock, Users, ThumbsUp, Phone, MapPin, Award, Zap, AlertTriangle, BadgeCheck,
  PackageCheck, X, Play, Pause, Volume2, VolumeX, ChevronDown, CheckCircle2, ChevronRight
} from "lucide-react";
import heroMango from "@/assets/fb-img-3.jpg";
import m1 from "@/assets/fb-img-1.jpg";
import m2 from "@/assets/fb-img-4.jpg";
import m3 from "@/assets/fb-img-5.jpg";
import c4 from "@/assets/fb-img-2.png";
import video1 from "@/assets/fb-video-1.mp4";
import video2 from "@/assets/fb-video-2.mp4";

const galleryImages = [m1, m2, m3, c4, heroMango];

export const Route = createFileRoute("/")(({
  component: Index,
  head: () => ({
    meta: [
      { title: "Rajshahi Local Mango — আমের রাজধানী রাজশাহী থেকে সরাসরি!" },
      { name: "description", content: "আগে আম পাবেন, পছন্দ হলে তারপর টাকা পরিশোধ করবেন! রাজশাহীর সুপার প্রিমিয়াম আম। ১০০% ফরমালিনমুক্ত।" },
    ],
  }),
}));

const products = [
  { id: 1, weight: "১২ কেজি প্যাকেজ", weightEn: 12, price: 1320, oldPrice: 1800, img: m1, badge: "জনপ্রিয়" },
  { id: 2, weight: "২০ কেজি প্যাকেজ", weightEn: 20, price: 2200, oldPrice: 3000, img: m2, badge: "বেস্ট সেলার", best: true },
  { id: 3, weight: "২৫ কেজি প্যাকেজ", weightEn: 25, price: 2690, oldPrice: 3750, img: m3, badge: "সেরা ভ্যালু" },
];

const mangoVarieties = ["হিমসাগর", "ল্যাংড়া", "আম্রপালী", "গোপালভোগ"];

const features = [
  { icon: Sprout, title: "সরাসরি রাজশাহী বাগান থেকে", desc: "কোনো মধ্যস্বত্বভোগী নেই — সরাসরি আমের রাজধানী থেকে খাঁটি আম।" },
  { icon: Leaf, title: "১০০% ফরমালিন ও কেমিক্যালমুক্ত", desc: "কার্বাইড বা ফরমালিন ছাড়া সরাসরি গাছ থেকে পেড়ে প্যাকিং করা।" },
  { icon: Award, title: "সুপার প্রিমিয়াম গ্রেড", desc: "বড় সাইজের প্রিমিয়াম আম, আঁশ নেই, স্বাদে ও সুগন্ধে সেরা।" },
  { icon: Truck, title: "ফ্রি ও দ্রুত হোম ডেলিভারি", desc: "সারা বাংলাদেশে নিরাপদ প্যাকেজিং ও ক্যাশ অন হোম ডেলিভারি।" },
];

const reviews = [
  { name: "নুসরাত জাহান", loc: "ঢাকা, ধানমন্ডি", text: "রাজশাহীর আসল ল্যাংড়া আর হিমসাগরের স্বাদ পেলাম অনেকদিন পর! আমে কোনো আঁশ নেই আর মিষ্টিতে ভরপুর।", rating: 5, qty: "২০ কেজি" },
  { name: "রাকিবুল হাসান", loc: "চট্টগ্রাম", text: "প্যাকেজিং দারুণ ছিল। গাছপাকা ফ্রেশ আম। একটা আমও নষ্ট পাইনি।", rating: 5, qty: "১২ কেজি" },
  { name: "ফারজানা আক্তার", loc: "সিলেট", text: "বাচ্চারা আম খুবই পছন্দ করেছে। রসালো ও সুগন্ধে চমৎকার।", rating: 5, qty: "২৫ কেজি" },
  { name: "তানভীর আহমেদ", loc: "ঢাকা, উত্তরা", text: "সবচেয়ে ভালো লেগেছে আগে আম দেখে তারপর টাকা পরিশোধ করা গেছে। ১০০% ট্রাস্টেড।", rating: 5, qty: "২০ কেজি" },
];

const liveOrders = [
  { name: "সাজ্জাদ", loc: "মিরপুর", qty: "১২ কেজি", time: "২ মিনিট আগে" },
  { name: "মাহমুদা", loc: "উত্তরা", qty: "২০ কেজি", time: "৫ মিনিট আগে" },
  { name: "রিফাত", loc: "বনানী", qty: "২৫ কেজি", time: "৮ মিনিট আগে" },
  { name: "সুমাইয়া", loc: "ঢাকা", qty: "১২ কেজি", time: "১২ মিনিট আগে" },
  { name: "ইমরান", loc: "নারায়ণগঞ্জ", qty: "২০ কেজি", time: "১৫ মিনিট আগে" },
];

const faqs = [
  { q: "ডেলিভারি কীভাবে পাবো এবং কতদিন লাগবে?", a: "কুরিয়ারের মাধ্যমে সরাসরি আপনার বাসায় ডেলিভারি দেওয়া হবে। সাধারণত ঢাকা ও রাজশাহীতে ২৪–৪৮ ঘণ্টা এবং দেশের অন্য জেলায় ২–৩ দিনের মধ্যে পৌঁছে যাবে।" },
  { q: "আমের গুণগত মান কেমন হবে?", a: "রাজশাহীর একদম খাঁটি ও সুপার প্রিমিয়াম আম। কোনো আঁশ থাকবে না। দেখতে অত্যন্ত ফ্রেশ এবং খেতে মিষ্টিতে ভরপুর।" },
  { q: "আম কি ফরমালিন বা কেমিক্যাল মুক্ত?", a: "জি, আমাদের আম ১০০% কেমিক্যাল ও ফরমালিন মুক্ত। বাগান থেকে সরাসরি পেড়ে কাঁচা-পাকা অবস্থায় পাঠানো হয়, যা কোনো বিষাক্ত প্রলেপ ছাড়াই স্বাভাবিক নিয়মে পেকে যায়।" },
  { q: "টাকা কীভাবে পরিশোধ করব?", a: "ক্যাশ অন হোম ডেলিভারি! আগে আম হাতে পাবেন, নিজে দেখে চেক করবেন, তারপর ডেলিভারিম্যানের কাছে টাকা পরিশোধ করবেন। কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই।" },
  { q: "আমের সাইজ বা স্বাদে সমস্যা হলে কী করব?", a: "আমাদের রয়েছে ১০০% রিপ্লেসমেন্ট গ্যারান্টি। পরিবহনে আম নষ্ট হলে বা অন্য কোনো সমস্যা হলে সাথে সাথে আমাদের জানালে সমপরিমাণ আম ফ্রিতে পুনরায় পাঠানো হবে।" },
];

const compare = [
  { feat: "গাছপাকা অরিজিনাল আম", us: true, them: false },
  { feat: "ফরমালিন/কার্বাইডমুক্ত", us: true, them: false },
  { feat: "ফ্রি হোম ডেলিভারি", us: true, them: false },
  { feat: "রিপ্লেসমেন্ট গ্যারান্টি", us: true, them: false },
  { feat: "ক্যাশ অন ডেলিভারি", us: true, them: true },
  { feat: "সরাসরি বাগান থেকে", us: true, them: false },
];

function useCountdown(hours: number) {
  const [time, setTime] = useState(hours * 3600);
  useEffect(() => {
    const t = setInterval(() => setTime((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(time / 3600);
  const m = Math.floor((time % 3600) / 60);
  const s = time % 60;
  return { h, m, s };
}

function Index() {
  const [selected, setSelected] = useState(products[1]);
  const [selectedVariety, setSelectedVariety] = useState(mangoVarieties[0]);
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", phone: "", address: "", note: "" });
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [confirmedDetails, setConfirmedDetails] = useState<{
    variety: string;
    weight: string;
    qty: number;
    price: number;
    name: string;
    phone: string;
    address: string;
  } | null>(null);
  const [toastIdx, setToastIdx] = useState(0);
  const [showToast, setShowToast] = useState(true);
  const { h, m, s } = useCountdown(5);

  const [playingVideo, setPlayingVideo] = useState<number | null>(null);
  const [mutedVideo, setMutedVideo] = useState<boolean>(true);
  const videoRef1 = useRef<HTMLVideoElement>(null);
  const videoRef2 = useRef<HTMLVideoElement>(null);

  const togglePlay = (idx: number) => {
    const ref = idx === 1 ? videoRef1 : videoRef2;
    if (ref.current) {
      if (playingVideo === idx) {
        ref.current.pause();
        setPlayingVideo(null);
      } else {
        const otherRef = idx === 1 ? videoRef2 : videoRef1;
        if (otherRef.current) {
          otherRef.current.pause();
        }
        ref.current.play().catch((err) => console.log(err));
        setPlayingVideo(idx);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMutedVideo(!mutedVideo);
  };

  useEffect(() => {
    const t = setInterval(() => {
      setShowToast(false);
      setTimeout(() => {
        setToastIdx((i) => (i + 1) % liveOrders.length);
        setShowToast(true);
      }, 400);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const subtotal = selected.price * qty;
  const saved = (selected.oldPrice - selected.price) * qty;
  const stockLeft = 17;

  const pad = (n: number) => String(n).padStart(2, "0");

  if (isConfirmed && confirmedDetails) {
    return (
      <div className="min-h-screen bg-[#f8fafc] font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden flex items-center justify-center p-4">
        {/* CONFIRMATION BODY */}
        <main className="w-full max-w-lg">
          <div className="bg-white rounded-3xl border border-green-100 p-6 md:p-8 shadow-2xl text-center space-y-8 animate-fade-up">
            
            {/* Animated Success Icon */}
            <div className="mx-auto h-20 w-20 md:h-24 md:w-24 rounded-full bg-green-50 flex items-center justify-center border border-green-100 shadow-inner">
              <CheckCircle2 className="h-12 w-12 md:h-16 md:w-16 text-green-500 animate-bounce" style={{ animationDuration: '2s' }} />
            </div>

            {/* Heading */}
            <div className="space-y-3">
              <h1 className="text-2xl font-extrabold text-slate-800 md:text-3xl tracking-tight">
                অর্ডারটি সফলভাবে সম্পন্ন হয়েছে! 🎉
              </h1>
              <p className="text-slate-600 font-semibold text-sm md:text-base leading-relaxed">
                আমাদের প্রতিনিধি আগামী ২৪ ঘণ্টার মধ্যে আপনার নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন।
              </p>
            </div>

            {/* Order Details Card */}
            <div className="bg-slate-50/80 rounded-2xl p-5 md:p-6 border border-slate-200/60 text-left space-y-4 shadow-sm">
              <h3 className="font-bold text-base md:text-lg text-slate-800 border-b border-slate-200/80 pb-3 flex items-center gap-2">
                <PackageCheck className="h-5 w-5 text-orange-500" /> অর্ডারের বিবরণ
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm font-medium">
                <div>
                  <p className="text-slate-500 font-semibold">আমের জাত</p>
                  <p className="text-slate-800 font-bold mt-0.5">{confirmedDetails.variety}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-semibold">প্যাকেজ ও পরিমাণ</p>
                  <p className="text-slate-800 font-bold mt-0.5">{confirmedDetails.weight} (পরিমাণ: {confirmedDetails.qty} টি)</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-slate-500 font-semibold">মোট মূল্য (ক্যাশ অন ডেলিভারি)</p>
                  <p className="text-orange-600 font-black text-xl mt-0.5 flex items-center gap-2">
                    ৳{confirmedDetails.price.toLocaleString("bn-BD")} 
                    <span className="text-[10px] md:text-xs text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded font-extrabold">ফ্রি ডেলিভারি</span>
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200/80 pt-4 space-y-3 text-xs md:text-sm font-medium">
                <div>
                  <p className="text-slate-500 font-semibold">নাম</p>
                  <p className="text-slate-800 font-bold mt-0.5">{confirmedDetails.name}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-semibold">মোবাইল নাম্বার</p>
                  <p className="text-slate-800 font-bold mt-0.5">{confirmedDetails.phone}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-semibold">ডেলিভারি ঠিকানা</p>
                  <p className="text-slate-850 font-semibold mt-0.5 leading-relaxed">{confirmedDetails.address}</p>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 md:p-5 flex items-start gap-3 text-left text-orange-800">
              <ShieldCheck className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm font-semibold leading-relaxed">
                <span className="font-extrabold">১০০% গ্যারান্টি:</span> আমাদের আম ক্যাশ অন ডেলিভারি। আম হাতে পেয়ে দেখে বুঝে তারপর টাকা পরিশোধ করবেন। কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই।
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => {
                  setIsConfirmed(false);
                  setConfirmedDetails(null);
                  setForm({ name: "", phone: "", address: "", note: "" });
                  setQty(1);
                  window.scrollTo(0, 0);
                }}
                className="flex-grow inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-3.5 px-6 text-sm md:text-base font-bold text-white shadow-lg hover:scale-[1.02] transition-transform duration-200"
              >
                হোম পেজে ফিরে যান
              </button>
              <a
                href="https://wa.me/8801755460923"
                target="_blank"
                rel="noreferrer"
                className="flex-grow inline-flex items-center justify-center gap-2 rounded-2xl border border-green-500/80 bg-green-500/5 hover:bg-green-500/10 py-3.5 px-6 text-sm md:text-base font-bold text-green-700 transition"
              >
                <MessageCircle className="h-5 w-5 text-green-600" /> হোয়াটসঅ্যাপে যোগাযোগ করুন
              </a>
            </div>

          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 md:pb-0 bg-[#f8fafc] font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xl shadow-md">
              🥭
            </div>
            <span className="font-extrabold text-xl tracking-tight text-slate-800">
              Rajshahi<span className="text-orange-600">Local</span>Mango
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 font-medium text-slate-600">
            <a href="#about" className="hover:text-orange-600 transition">আমাদের সম্পর্কে</a>
            <a href="#video" className="hover:text-orange-600 transition">ভিডিও রিভিউ</a>
            <a href="#order" className="hover:text-orange-600 transition">অর্ডার করুন</a>
            <a href="tel:+8801755460923" className="flex items-center gap-1.5 text-orange-600 font-bold bg-orange-50 px-3 py-1.5 rounded-full hover:bg-orange-100 transition">
              <Phone className="h-4 w-4" /> 01755-460923
            </a>
          </div>
          {/* Mobile Direct Call Button */}
          <a
            href="tel:+8801755460923"
            className="md:hidden flex items-center justify-center h-10 w-10 rounded-full bg-orange-50 text-orange-600 hover:bg-orange-100 transition shadow-sm border border-orange-100 animate-pulse-ring"
          >
            <Phone className="h-5 w-5" />
          </a>
        </div>
      </nav>

      {/* URGENCY BAR */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white shadow-md relative z-40">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-center">
          <span className="flex items-center gap-1.5"><Flame className="h-4 w-4 shrink-0 text-yellow-200 animate-pulse" /> <span>৩০% ছাড় + ফ্রি ডেলিভারি চলছে!</span></span>
          <span className="hidden sm:block h-4 w-px bg-white/30" />
          <span className="flex items-center gap-1.5 shrink-0">
            <Clock className="h-4 w-4 text-yellow-200" />
            <span className="inline-flex gap-1 font-mono text-sm tracking-wider">
              <span className="rounded bg-black/20 px-1.5 py-0.5 backdrop-blur-sm shadow-inner">{pad(h)}</span>:
              <span className="rounded bg-black/20 px-1.5 py-0.5 backdrop-blur-sm shadow-inner">{pad(m)}</span>:
              <span className="rounded bg-black/20 px-1.5 py-0.5 backdrop-blur-sm shadow-inner">{pad(s)}</span>
            </span>
          </span>
        </div>
      </div>

      {/* HERO */}
      <section
        className="relative overflow-hidden text-white bg-scroll md:bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.7)), url(${heroMango})`,
          backgroundPosition: "center 30%",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#f8fafc]/90 pointer-events-none" />
        
        <div className="container mx-auto grid gap-12 px-4 py-16 md:grid-cols-2 md:items-center md:py-24 relative z-10">
          <div className="animate-fade-up space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-orange-500/20 px-4 py-1.5 text-xs font-bold text-orange-300 backdrop-blur-md shadow-[0_0_15px_rgba(249,115,22,0.3)]">
              <Flame className="h-3.5 w-3.5" /> লিমিটেড স্টক — মাত্র {stockLeft} টি প্যাকেজ বাকি
            </span>
            <h1 className="text-4xl font-extrabold leading-normal md:leading-tight md:text-5xl lg:text-7xl tracking-tight">
              আমের রাজধানী <br/>রাজশাহী থেকে <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300 drop-shadow-sm">সরাসরি! 🥭</span>
            </h1>
            <p className="max-w-xl text-base text-slate-100 md:text-xl font-bold leading-relaxed">
              আগে আম পাবেন, পছন্দ হলে তারপর টাকা পরিশোধ করবেন! <br className="hidden md:block"/> ১০০% ফরমালিনমুক্ত, তাজা এবং প্রিমিয়াম কোয়ালিটির নিশ্চয়তা।
            </p>

            {/* Rating row */}
            <div className="flex items-center gap-3 text-sm bg-white/10 w-max px-4 py-2 rounded-full backdrop-blur-sm border border-white/10">
              <div className="flex">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400 drop-shadow-sm" />)}
              </div>
              <span className="font-bold text-white">৪.৯/৫</span>
              <span className="text-slate-300 font-medium">(১০,০০০+ ফলোয়ার)</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#order"
                className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-lg font-bold text-white shadow-[0_10px_40px_-10px_rgba(249,115,22,0.8)] transition-all hover:scale-105 hover:shadow-[0_10px_50px_-10px_rgba(249,115,22,1)]"
              >
                <Zap className="h-5 w-5 animate-pulse" />
                এখনই অর্ডার করুন
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a href="https://wa.me/8801755460923" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-green-500/80 bg-green-500/10 px-6 py-4 text-sm font-bold backdrop-blur-md hover:bg-green-500/20 transition-colors text-white">
                <MessageCircle className="h-5 w-5 text-green-400" /> WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              {[
                { i: ShieldCheck, t: "আগে আম পরে টাকা" },
                { i: Truck, t: "ফ্রি হোম ডেলিভারি" },
                { i: PackageCheck, t: "ক্যাশ অন ডেলিভারি" },
              ].map(({i: I, t}) => (
                <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/30 bg-slate-800/40 px-3 py-1.5 text-xs font-semibold backdrop-blur-md shadow-sm">
                  <I className="h-3.5 w-3.5 text-orange-400" /> {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:ml-auto animate-float px-2 sm:px-0">
            <div className="relative z-10 overflow-hidden rounded-3xl border-4 border-white/20 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] bg-slate-900">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent z-10 pointer-events-none mix-blend-overlay"></div>
              <img src={m1} alt="তাজা রাজশাহীর আম" width={1024} height={1024} className="h-[280px] xs:h-[350px] sm:h-[400px] md:h-[450px] w-full object-cover transform hover:scale-105 transition-transform duration-700" />
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -left-2 sm:-left-6 z-20 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-slate-800 shadow-xl border border-orange-100 animate-bounce" style={{animationDuration: '3s'}}>
              <div className="flex items-center gap-1 mb-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 fill-orange-500 text-orange-500" />)}
              </div>
              <div className="text-[10px] sm:text-xs text-slate-500 font-semibold">১০,০০০+ সন্তুষ্ট গ্রাহক</div>
            </div>
            
            <div className="absolute -bottom-4 -right-2 sm:-right-6 z-20 rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-xl border border-orange-400/30">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <BadgeCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>অরিজিনাল রাজশাহী</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="py-20 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 text-orange-600 mb-2">
              <Leaf className="h-8 w-8" />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 md:text-5xl">আমাদের সম্পর্কে</h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              আমরা <span className="font-bold text-orange-600">Rajshahi Local Mango</span>. জুন ২০২১ থেকে আমাদের এই স্টার্টআপ জার্নির শুরু। আমাদের লক্ষ্য হলো রাজশাহীর একদম খাঁটি, ফ্রেশ এবং অরিজিনাল আম পুরো বাংলাদেশে সবার কাছে পৌঁছে দেওয়া।
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 px-4 sm:px-0 max-w-sm sm:max-w-none mx-auto">
               <a href="https://www.facebook.com/rajshahilocalmangobd" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#1877F2]/90 text-white px-5 py-3 rounded-xl font-bold transition shadow-md hover:shadow-lg text-sm sm:text-base">
                 <Facebook className="h-5 w-5" /> Facebook Page
               </a>
               <a href="https://rajshahilocalmango.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-5 py-3 rounded-xl font-bold transition shadow-sm border border-slate-200 text-sm sm:text-base">
                 আমাদের ওয়েবসাইট
               </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-slate-50 py-24 border-y border-slate-200/60">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-600">কেন আমরা আলাদা?</p>
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-slate-800 md:text-5xl tracking-tight">
              বিশ্বাস, স্বাদ আর টাটকার নিশ্চয়তা
            </h2>
          </div>
          <div className="grid items-center gap-16 md:grid-cols-2 lg:gap-24">
            <div className="relative mx-auto max-w-md w-full">
              <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl transition-transform duration-500 border-8 border-white">
                <img src={m2} alt="বাগানের আম" width={1024} height={1024} className="h-[300px] sm:h-[400px] md:h-[500px] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur-md border border-slate-100">
                  <div className="flex items-center gap-3 text-slate-800">
                    <div className="bg-orange-100 p-2 rounded-full text-orange-600"><Award className="h-6 w-6" /></div>
                    <div>
                      <div className="text-base font-extrabold">প্রিমিয়াম গ্রেড A+</div>
                      <div className="text-xs font-medium text-slate-500">সেরা সাইজ ও স্বাদ</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-2000"></div>
            </div>
            
            <div className="space-y-5 relative z-10">
              {features.map((f, i) => (
                <div key={i} className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 transition-all duration-300 hover:border-orange-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="flex items-start gap-3.5 sm:gap-5">
                    <div className="rounded-2xl bg-orange-50 p-3.5 sm:p-4 text-orange-600 transition-colors duration-300 group-hover:bg-orange-500 group-hover:text-white shadow-inner shrink-0">
                      <f.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-800 mb-1">{f.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">{f.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER GALLERY */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-600">গ্রাহকদের ছবি</p>
            <h2 className="text-3xl font-extrabold text-slate-800 md:text-5xl tracking-tight">
              আমাদের গ্রাহকরা যা পেয়েছেন
            </h2>
          </div>
          <div className="flex overflow-x-auto md:grid md:grid-cols-5 gap-4 max-w-5xl mx-auto snap-x snap-mandatory pb-6 md:pb-0 px-4 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {galleryImages.map((img, i) => (
              <div key={i} className="shrink-0 w-[75%] sm:w-[45%] md:w-full snap-center group relative overflow-hidden rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <img src={img} alt={`গ্রাহক ছবি ${i + 1}`} className="w-full h-48 sm:h-56 md:h-48 object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="text-white text-xs font-bold flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> ভেরিফাইড গ্রাহক</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO REELS SECTION */}
      <section id="video" className="bg-slate-50 py-24 border-y border-slate-200/60">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-600 border border-red-100 shadow-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span> 
              বাগান থেকে সরাসরি লাইভ ভিডিও
            </span>
            <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-5xl tracking-tight">
              ভিডিওতে দেখুন আমাদের তাজা আম
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Reel 1 */}
            <div
              onClick={() => togglePlay(1)}
              className="relative overflow-hidden rounded-[2rem] border border-slate-200 shadow-2xl bg-slate-900 group aspect-[9/16] max-w-[280px] xs:max-w-xs sm:max-w-sm mx-auto w-full cursor-pointer transform transition duration-500 hover:scale-[1.02]"
            >
              <video
                ref={videoRef1}
                src={video1}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-500"
                muted={mutedVideo}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/40 flex flex-col justify-between p-6">
                <div className="flex justify-end">
                  <button
                    onClick={toggleMute}
                    className="h-12 w-12 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white flex items-center justify-center transition border border-white/20"
                  >
                    {mutedVideo ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                  </button>
                </div>
                <div className="space-y-3 text-left">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-orange-600 px-3 py-1 rounded-full shadow-md">
                    ভিডিও ১ • আম পাড়ার দৃশ্য
                  </span>
                  <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md">
                    রাজশাহীর বাগান থেকে সরাসরি সুপার প্রিমিয়াম আম পাড়ার দৃশ্য
                  </h3>
                </div>
              </div>
              
              {/* Play Overlay */}
              {playingVideo !== 1 && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center transition group-hover:bg-black/10 backdrop-blur-[2px]">
                  <div className="h-20 w-20 rounded-full bg-white/90 text-orange-600 flex items-center justify-center shadow-2xl animate-pulse backdrop-blur-md">
                    <Play className="h-10 w-10 fill-current ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* Reel 2 */}
            <div
              onClick={() => togglePlay(2)}
              className="relative overflow-hidden rounded-[2rem] border border-slate-200 shadow-2xl bg-slate-900 group aspect-[9/16] max-w-[280px] xs:max-w-xs sm:max-w-sm mx-auto w-full cursor-pointer transform transition duration-500 hover:scale-[1.02]"
            >
              <video
                ref={videoRef2}
                src={video2}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-500"
                muted={mutedVideo}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/40 flex flex-col justify-between p-6">
                <div className="flex justify-end">
                  <button
                    onClick={toggleMute}
                    className="h-12 w-12 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white flex items-center justify-center transition border border-white/20"
                  >
                    {mutedVideo ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                  </button>
                </div>
                <div className="space-y-3 text-left">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-white bg-orange-600 px-3 py-1 rounded-full shadow-md">
                    ভিডিও ২ • কোয়ালিটি রিভিউ
                  </span>
                  <h3 className="text-xl font-bold text-white leading-tight drop-shadow-md">
                    আমের চমৎকার সাইজ ও প্রিমিয়াম প্যাকিংয়ের গ্রাহক রিভিউ
                  </h3>
                </div>
              </div>
              
              {/* Play Overlay */}
              {playingVideo !== 2 && (
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center transition group-hover:bg-black/10 backdrop-blur-[2px]">
                  <div className="h-20 w-20 rounded-full bg-white/90 text-orange-600 flex items-center justify-center shadow-2xl animate-pulse backdrop-blur-md">
                    <Play className="h-10 w-10 fill-current ml-1" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="bg-slate-800 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url(${m3})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(100%)' }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-400">তুলনা করুন</p>
            <h2 className="text-3xl font-extrabold md:text-5xl">
              আমরা vs অন্য বিক্রেতা
            </h2>
          </div>
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-600 bg-slate-900/80 backdrop-blur-xl shadow-2xl">
            <div className="grid grid-cols-3 bg-slate-900 border-b border-slate-700 text-center">
              <div className="p-3 md:p-5 font-bold text-slate-300 text-xs sm:text-sm md:text-lg text-left">ফিচার</div>
              <div className="p-3 md:p-5 font-extrabold text-orange-400 text-xs sm:text-sm md:text-lg border-x border-slate-700 bg-slate-800/50">Rajshahi Local Mango</div>
              <div className="p-3 md:p-5 font-bold text-slate-400 text-xs sm:text-sm md:text-lg">অন্যরা</div>
            </div>
            {compare.map((row, i) => (
              <div key={i} className={`grid grid-cols-3 border-b border-slate-700/50 transition hover:bg-slate-800/50`}>
                <div className="p-3 md:p-5 text-xs sm:text-sm md:text-base font-semibold text-slate-200">{row.feat}</div>
                <div className="flex items-center justify-center p-3 md:p-5 border-x border-slate-700/50 bg-slate-800/30">
                  {row.us ? <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-green-400 shrink-0" /> : <X className="h-5 w-5 md:h-6 md:w-6 text-red-500 shrink-0" />}
                </div>
                <div className="flex items-center justify-center p-3 md:p-5">
                  {row.them ? <CheckCircle2 className="h-5 w-5 md:h-6 md:w-6 text-slate-500 shrink-0" /> : <X className="h-5 w-5 md:h-6 md:w-6 text-slate-600 shrink-0" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-600">গ্রাহক রিভিউ</p>
            <h2 className="text-3xl font-extrabold text-slate-800 md:text-5xl tracking-tight">আমাদের গ্রাহকেরা যা বলেন</h2>
            <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-md border border-slate-100">
              <div className="flex">{[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />)}</div>
              <span className="text-base font-extrabold text-slate-800">৪.৯ গড় <span className="text-slate-500 font-medium">(১০,০০০+ ফলোয়ার)</span></span>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r, i) => (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl relative">
                <div className="absolute top-6 right-6 text-slate-200 opacity-50">
                  <svg className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/></svg>
                </div>
                <div className="flex mb-4">{[1,2,3,4,5].slice(0, r.rating).map(j => <Star key={j} className="h-5 w-5 fill-amber-400 text-amber-400" />)}</div>
                <p className="text-base text-slate-700 font-medium italic leading-relaxed mb-6">"{r.text}"</p>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <div>
                    <p className="text-base font-bold text-slate-800">{r.name}</p>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mt-1"><MapPin className="h-3.5 w-3.5" /> {r.loc}</p>
                  </div>
                  <span className="rounded-xl bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 border border-orange-100">{r.qty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 border-t border-slate-200">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-orange-600">সাধারণ জিজ্ঞাসা</p>
            <h2 className="text-3xl font-extrabold text-slate-800 md:text-5xl tracking-tight">আপনার প্রশ্নের উত্তর</h2>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all hover:shadow-md">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="text-base font-bold text-slate-800 pr-4">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 text-orange-500 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-96 pb-6" : "max-h-0"}`}>
                  <p className="px-6 text-sm text-slate-600 leading-relaxed font-medium">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER */}
      <section id="order" className="relative py-24 bg-slate-50 border-t border-slate-200 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-orange-50 to-transparent pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-5 py-2 text-sm font-extrabold text-red-600 shadow-sm border border-red-200 animate-pulse">
              <AlertTriangle className="h-5 w-5" /> লিমিটেড অফার — দ্রুত অর্ডার করুন
            </span>
            <h2 className="mt-6 text-4xl font-extrabold text-slate-800 md:text-6xl tracking-tight">আপনার প্যাকেজটি কনফার্ম করুন</h2>
            <p className="mt-4 text-lg font-medium text-slate-500">ফ্রি ডেলিভারি + স্পেশাল ডিসকাউন্ট — শুধু আজকের জন্য</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 max-w-6xl mx-auto">
            {/* Product picker */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
                <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3 mb-6">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-white text-sm">১</span>
                  আমের জাত নির্বাচন করুন
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {mangoVarieties.map((v) => (
                    <button
                      key={v}
                      onClick={() => setSelectedVariety(v)}
                      className={`py-3 px-2 text-center font-bold rounded-xl border transition-all duration-200 ${
                        selectedVariety === v
                          ? "border-orange-500 bg-orange-50/70 text-orange-850 shadow-sm font-extrabold"
                          : "border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:bg-orange-50/30"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
                <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3 mb-6">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-white text-sm">২</span>
                  প্যাকেজ ও পরিমাণ
                </h3>
                <div className="space-y-4">
                  {products.map((p) => {
                    const isSelected = selected.id === p.id;
                    const discount = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
                    return (
                      <div
                        key={p.id}
                        onClick={() => { setSelected(p); setQty(1); }}
                        className={`relative flex flex-col sm:flex-row w-full items-start sm:items-center gap-5 rounded-2xl border p-4 sm:p-5 text-left transition-all duration-300 cursor-pointer ${
                          isSelected ? "border-orange-500 bg-orange-50/40 shadow-md transform scale-[1.01]" : "border-slate-200 bg-white hover:border-orange-300"
                        } ${p.best && !isSelected ? "ring-1 ring-orange-400/20" : ""}`}
                      >
                        <div className="flex items-center gap-5 w-full sm:w-auto flex-1">
                          <div className="relative shrink-0">
                            <img src={p.img} alt={p.weight} width={80} height={80} className="h-20 w-20 rounded-xl object-cover shadow-sm border border-slate-100" />
                            {isSelected && (
                              <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1 shadow-md">
                                <Check className="h-3 w-3" strokeWidth={3} />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <p className="font-extrabold text-lg text-slate-800">{p.weight}</p>
                              <span className="rounded-md bg-red-100 px-2 py-0.5 text-xs font-bold text-red-600">-{discount}%</span>
                            </div>
                            <div className="flex items-baseline gap-2 mb-1.5">
                              <p className="text-xl font-black text-orange-600">৳{p.price.toLocaleString("bn-BD")}</p>
                              <p className="text-sm font-semibold text-slate-400 line-through">৳{p.oldPrice.toLocaleString("bn-BD")}</p>
                            </div>
                            <p className="inline-flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">✓ ফ্রি হোম ডেলিভারি</p>
                          </div>
                        </div>
                        
                        {isSelected && (
                          <div className="flex flex-col items-start sm:items-end w-full sm:w-auto mt-4 sm:mt-0 border-t sm:border-t-0 border-slate-200 pt-4 sm:pt-0 gap-2">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">পরিমাণ</span>
                            <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white p-1 shadow-sm">
                              <button onClick={(e) => { e.stopPropagation(); setQty(Math.max(1, qty - 1)); }} className="rounded-lg p-2 hover:bg-slate-100 text-slate-600 transition"><Minus className="h-4 w-4" /></button>
                              <span className="min-w-[24px] text-center text-base font-bold text-slate-800">{qty}</span>
                              <button onClick={(e) => { e.stopPropagation(); setQty(qty + 1); }} className="rounded-lg p-2 hover:bg-slate-100 text-slate-600 transition"><Plus className="h-4 w-4" /></button>
                            </div>
                          </div>
                        )}
                        
                        {p.badge && (
                          <span className="absolute -top-3 right-4 rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-white shadow-md">
                            {p.badge}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-[2rem] border border-orange-200/60 bg-white p-6 md:p-8 shadow-2xl">
                <div className="mb-6 pb-6 border-b border-slate-100">
                  <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3 mb-2">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 text-white text-sm">৩</span>
                    অর্ডার সামারি
                  </h3>
                  <div className="flex items-center gap-4 mt-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <img src={selected.img} alt={selected.weight} width={56} height={56} className="h-14 w-14 rounded-xl object-cover shadow-sm" />
                    <div className="flex-1">
                      <p className="font-bold text-slate-800">{selectedVariety} আম – {selected.weight}</p>
                      <p className="text-sm font-semibold text-slate-500">পরিমাণ: {qty} টি</p>
                    </div>
                    <p className="font-black text-lg text-slate-800">৳{subtotal.toLocaleString("bn-BD")}</p>
                  </div>
                  <div className="mt-4 space-y-2 text-sm font-medium px-1">
                    <div className="flex justify-between text-slate-600"><span>ডেলিভারি চার্জ</span><span className="font-bold text-green-600">ফ্রি</span></div>
                    <div className="flex justify-between text-red-500"><span>আপনি সেভ করছেন</span><span className="font-bold">৳{saved.toLocaleString("bn-BD")}</span></div>
                  </div>
                  <div className="mt-4 flex justify-between bg-orange-50 px-4 py-3 rounded-xl border border-orange-100">
                    <span className="text-lg font-bold text-slate-800">সর্বমোট</span>
                    <span className="text-2xl font-black text-orange-600">৳{subtotal.toLocaleString("bn-BD")}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "আপনার নাম *", key: "name", ph: "পূর্ণ নাম লিখুন", type: "text" },
                    { label: "মোবাইল নাম্বার *", key: "phone", ph: "১১ ডিজিটের মোবাইল নাম্বার", type: "tel" },
                    { label: "ডেলিভারি ঠিকানা *", key: "address", ph: "বাসা, রোড, এলাকা, থানা, জেলা", textarea: true },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="mb-1.5 block text-sm font-bold text-slate-700">{f.label}</label>
                      {f.textarea ? (
                        <textarea
                          rows={3}
                          value={(form as any)[f.key]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          placeholder={f.ph}
                          className="w-full rounded-xl border border-slate-300/80 bg-slate-50/50 px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm outline-none transition-all focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 placeholder:text-slate-400"
                        />
                      ) : (
                        <input
                          type={f.type}
                          value={(form as any)[f.key]}
                          onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                          placeholder={f.ph}
                          className="w-full rounded-xl border border-slate-300/80 bg-slate-50/50 px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm outline-none transition-all focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10 placeholder:text-slate-400"
                        />
                      )}
                    </div>
                  ))}

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
                          alert("দয়া করে নাম, মোবাইল ও ঠিকানা পূরণ করুন।");
                          return;
                        }
                        if (!/^01[3-9]\d{8}$/.test(form.phone.trim())) {
                          alert("সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।");
                          return;
                        }
                        
                        setConfirmedDetails({
                          variety: selectedVariety,
                          weight: selected.weight,
                          qty: qty,
                          price: subtotal,
                          name: form.name.trim(),
                          phone: form.phone.trim(),
                          address: form.address.trim(),
                        });
                        setIsConfirmed(true);
                        window.scrollTo(0, 0);

                        const msg =
                          `আসসালামু আলাইকুম, Rajshahi Local Mango থেকে আমি অর্ডার করতে চাই:\n\n` +
                          `আমের জাত: ${selectedVariety}\n` +
                          `প্যাকেজ: ${selected.weight}\n` +
                          `পরিমাণ: ${qty} টি\n` +
                          `মোট মূল্য: ৳${subtotal.toLocaleString("bn-BD")} (ফ্রি হোম ডেলিভারি)\n\n` +
                          `নাম: ${form.name}\n` +
                          `মোবাইল: ${form.phone}\n` +
                          `ঠিকানা: ${form.address}\n`;
                        window.open(
                          `https://wa.me/8801755460923?text=${encodeURIComponent(msg)}`,
                          "_blank",
                        );
                      }}
                      className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 py-4 text-lg font-bold text-white shadow-[0_8px_25px_-8px_rgba(249,115,22,0.6)] transition-all hover:scale-[1.02] hover:shadow-[0_12px_30px_-8px_rgba(249,115,22,0.8)] focus:outline-none focus:ring-4 focus:ring-orange-500/30"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <CheckCircle2 className="h-5 w-5" />
                        অর্ডার কনফার্ম করুন
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-bold text-slate-500 pt-3">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-green-500" /> সুরক্ষিত</span>
                    <span className="flex items-center gap-1.5"><PackageCheck className="h-4 w-4 text-green-500" /> ক্যাশ অন ডেলিভারি</span>
                    <span className="flex items-center gap-1.5"><ThumbsUp className="h-4 w-4 text-green-500" /> রিপ্লেসমেন্ট গ্যারান্টি</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 pt-20 pb-10 text-slate-400 border-t-4 border-orange-500">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 md:grid-cols-3 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-xl">🥭</div>
                <span className="font-extrabold text-xl tracking-tight text-white">Rajshahi<span className="text-orange-500">Local</span>Mango</span>
              </div>
              <p className="text-sm font-medium leading-relaxed mb-6 max-w-sm">
                আমের রাজধানী রাজশাহী থেকে সারা বাংলাদেশে সুপার প্রিমিয়াম অরিজিনাল আম সরবরাহকারী একটি বিশ্বস্ত প্রতিষ্ঠান। 
              </p>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/rajshahilocalmangobd" target="_blank" rel="noreferrer" className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors duration-300">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-6">যোগাযোগ</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-orange-500 shrink-0" />
                  <span>Laxmipur, Rajshahi,<br/>Rajshahi Division, Bangladesh</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                  <a href="tel:+8801755460923" className="hover:text-white transition">01755-460923</a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-orange-500 shrink-0" />
                  <a href="mailto:rajshahilocalmango@gmail.com" className="hover:text-white transition">rajshahilocalmango@gmail.com</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-6">জরুরী লিংক</h4>
              <ul className="space-y-3 text-sm font-medium">
                <li><a href="#about" className="hover:text-orange-500 transition flex items-center gap-2"><ChevronRight className="h-4 w-4" /> আমাদের সম্পর্কে</a></li>
                <li><a href="#order" className="hover:text-orange-500 transition flex items-center gap-2"><ChevronRight className="h-4 w-4" /> অর্ডার করুন</a></li>
                <li><a href="https://rajshahilocalmango.com" target="_blank" rel="noreferrer" className="hover:text-orange-500 transition flex items-center gap-2"><ChevronRight className="h-4 w-4" /> ওয়েবসাইট ভিজিট করুন</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm font-medium flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Rajshahi Local Mango. All rights reserved.</p>
            <div className="flex gap-4 text-slate-500">
              <a href="#" className="hover:text-white transition">Privacy Policy</a>
              <a href="#" className="hover:text-white transition">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE BOTTOM CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-orange-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] md:hidden p-3">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs font-bold text-slate-500">সর্বমোট</p>
            <p className="text-lg font-black text-orange-600">৳{subtotal.toLocaleString("bn-BD")}</p>
          </div>
          <a
            href="#order"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-sm font-bold text-white shadow-lg"
          >
            <Zap className="h-4 w-4" /> এখনই অর্ডার করুন
          </a>
        </div>
      </div>

      {/* TOAST NOTIFICATION */}
      <div
        className={`fixed bottom-20 md:bottom-6 left-6 z-50 flex max-w-sm items-center gap-4 rounded-2xl bg-slate-900/95 p-4 text-white shadow-2xl backdrop-blur-md transition-all duration-500 border border-slate-700 md:left-10 ${
          showToast ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-xl shadow-inner">
          🥭
        </div>
        <div>
          <p className="text-sm font-bold text-slate-200">
            {liveOrders[toastIdx].name} <span className="font-medium text-slate-400">({liveOrders[toastIdx].loc})</span>
          </p>
          <p className="text-xs text-slate-300 mt-0.5">
            এইমাত্র <span className="font-bold text-orange-400">{liveOrders[toastIdx].qty}</span> অর্ডার করেছেন
          </p>
          <p className="mt-1 text-[10px] font-semibold text-slate-500 flex items-center gap-1">
            <Clock className="h-3 w-3" /> {liveOrders[toastIdx].time}
          </p>
        </div>
      </div>
    </div>
  );
}
