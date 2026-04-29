/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  ExternalLink, 
  Github, 
  Mail, 
  CheckCircle2, 
  Users, 
  Zap, 
  Layout, 
  Store,
  LineChart,
  Megaphone,
  Palette,
  MessageSquare,
  Briefcase,
  Layers,
  Sparkles,
  Trophy,
  Instagram,
  Facebook,
  Youtube
} from "lucide-react";

/**
 * Professional Marketing Portfolio
 * Design Concept: High-end Agency / Brand Director Aesthetic
 */

const NAV_ITEMS = [
  { name: "作品案例", href: "#projects" },
  { name: "關於我", href: "#about" },
  { name: "聯絡我", href: "#contact" },
];

const METRICS = [
  { label: "合作創作者", value: "200+", detail: "Creators & KOLs" },
  { label: "單月穩定營收", value: "40萬+", detail: "Monthly Growth" },
  { label: "單檔聯名專案", value: "400萬+", detail: "Project Revenue" },
  { label: "線下活動營運", value: "4年+", detail: "Years Experience" },
];

const PROJECTS = [
  {
    id: "case-1",
    title: "線下活動與展會營運｜一日店長與參展專案",
    category: "Event Operation",
    description: "從 0 建立線下互動型銷售活動，結合消費門檻與體驗設計，成功提升現場轉換率。活動持續營運近 4 年，累積穩定來客與高回訪行為。規劃展會攤位與現場呈現，整合動線設計、互動體驗與促銷機制，提升停留率與參與度。",
    tags: ["活動企劃", "展會營運", "現場銷售", "體驗設計", "品牌互動"],
    image: "/regenerated_image_1777454055553.png",
    links: [
      { label: "Facebook", url: "https://www.facebook.com/dptoysonly/", icon: Facebook },
      { label: "Instagram", url: "https://www.instagram.com/dptoysonly/", icon: Instagram }
    ]
  },
  {
    id: "case-2",
    title: "品牌話題與看板行銷",
    category: "Brand Buzz",
    description: "規劃門市大型創意看板，成功引發海內外社群轉發討論與媒體報導。提升品牌自然曝光與話題熱度，擴大非付費流量來源。執行廣告與社群文案發想，提高內容傳播力與社群互動率。規劃消費結合捐贈之公益活動，提升參與動機與品牌形象。",
    tags: ["話題操作", "病毒行銷", "戶外廣告", "社群擴散", "品牌聲量"],
    image: "/regenerated_image_1777454480022.mg/08c773125281598047ee1f75f2d464fc",
    links: [
      { label: "媒體報導", url: "https://tw.news.yahoo.com/", icon: ExternalLink },
      { label: "Facebook", url: "https://www.facebook.com/dptoysonly/", icon: Facebook },
      { label: "Instagram", url: "https://www.instagram.com/dptoysonly/", icon: Instagram }
    ]
  },
  {
    id: "case-3",
    title: "YouTuber / KOL / VTuber 商業合作體系",
    category: "Creator Economics",
    description: "建立創作者合作體系，合作超過 200 位創作者，並持續優化導購與轉換策略。長期合作平均每月穩定貢獻 40萬+ 營收。建立合作 SOP、分潤模式、內容審核與成效追蹤機制，讓合作可規模化成長。",
    tags: ["KOL行銷", "聯盟合作", "商業開發", "成效行銷", "內容導購"],
    image: "/regenerated_image_1777454481428.png",
    links: [
      { label: "合作清單", url: "https://www.youtube.com/playlist?list=PLgP7ZYIxsAP8LRLj_jmnvUW2dgb5v2qId", icon: Youtube }
    ]
  },
  {
    id: "case-4",
    title: "VTuber 聯名合作｜單案營收 400萬+",
    category: "IP Collaboration",
    description: "主導 VTuber 商業合作企劃，打造正式聯名商品。單一專案創造 400萬+ 營收，並進一步轉化為長期合作關係。整合商品企劃、社群預熱、內容曝光、粉絲導購與銷售節奏操作，放大合作效益。",
    tags: ["VTuber行銷", "IP合作", "商品企劃", "粉絲經濟", "聯名操作"],
    image: "/regenerated_image_1777454482104.png",
    links: [
      { label: "查看商品", url: "https://www.dp.toys/categories/cooperate?page=1&sort_by=&order_by=&limit=24", icon: ExternalLink }
    ]
  },
  {
    id: "case-5",
    title: "社群經營與品牌擴散",
    category: "Community Strategy",
    description: "透過高互動內容吸引潛在受眾並轉化為粉絲關係，持續擴大目標族群觸及。搭配留言互動、節慶話題、社群活動與內容企劃，提高黏著度與心佔率。進一步帶動後續轉換與營收成長。",
    tags: ["社群經營", "內容行銷", "粉絲成長", "品牌擴散", "轉單策略"],
    image: "/regenerated_image_1777454482860.png",
    links: [
      { label: "官方專頁", url: "https://www.facebook.com/dptoysonly/?locale=hr_HR", icon: Facebook }
    ]
  }
];

const SKILLS = [
  { icon: Layout, title: "品牌策略" },
  { icon: Store, title: "活動企劃" },
  { icon: MessageSquare, title: "社群經營" },
  { icon: Users, title: "KOL合作" },
  { icon: Briefcase, title: "商業開發" },
  { icon: Megaphone, title: "內容行銷" },
  { icon: Palette, title: "廣告文案" },
  { icon: LineChart, title: "數據轉換優化" },
  { icon: Layers, title: "異業合作" },
  { icon: CheckCircle2, title: "專案管理" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-2xl border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-black tracking-tighter flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-white rounded-sm flex items-center justify-center">
              <span className="text-black text-sm font-bold">竹</span>
            </div>
            <span>PORTFOLIO.</span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="text-xs font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors"
              >
                {item.name}
              </motion.a>
            ))}
          </div>
        </nav>
      </header>

      <main>
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-1/4 -right-20 w-96 h-96 bg-orange-600/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-white/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto w-full relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-20"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/70">
                  Brand Director & Growth Specialist
                </span>
              </div>
              <h1 className="text-6xl md:text-[8rem] font-black leading-[0.85] tracking-tighter mb-12 uppercase">
                品牌行銷 <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 italic">商業成長</span> <br />
                話題操作
              </h1>
              <p className="text-xl md:text-2xl text-white/40 max-w-2xl leading-relaxed mb-12 font-medium">
                擅長透過內容策略、異業合作、社群擴散與活動企劃，打造可被看見、可被討論、可被轉換的品牌成長模式。
              </p>
              <div className="flex flex-wrap gap-6">
                <a 
                  href="#projects" 
                  className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-none hover:bg-orange-500 hover:text-white transition-all hover:-translate-y-1 active:translate-y-0"
                >
                  查看作品案例
                </a>
              </div>
            </motion.div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-12 border-t border-white/10">
              {METRICS.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-4xl md:text-[40px] font-black mb-1 text-white">{metric.value}</div>
                  <div className="text-xs font-bold text-orange-500 uppercase tracking-widest">{metric.label}</div>
                  <div className="text-[10px] text-white/30 uppercase tracking-widest font-medium">{metric.detail}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section id="about" className="py-32 px-6 bg-[#0a0a0a]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                {/* 替換圖片：請將 src 更改為您的個人專業照 */}
                <img 
                  src="https://s.yimg.com/ny/api/res/1.2/iDOJka7Y7LRGJgZDEZkV8Q--/YXBwaWQ9aGlnaGxhbmRlcjt3PTk2MDtoPTY0MA--/https://media.zenfs.com/ko/mirrormedia.mg/08c773125281598047ee1f75f2d464fc" 
                  alt="陳彥竹" 
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-orange-600 rounded-full flex flex-col items-center justify-center p-6 text-center transform rotate-12">
                <span className="text-3xl font-black text-white">5+</span>
                <span className="text-xs font-bold text-white uppercase tracking-tighter">Years of Industry Impact</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <div className="inline-block px-4 py-1 border border-orange-500 text-orange-500 text-[10px] font-black uppercase tracking-widest">
                Professional Profile
              </div>
              <h2 className="text-5xl font-black tracking-tighter">
                精於話題企劃 <br />
                <span className="text-white/40">更在乎商業變現</span>
              </h2>
              <div className="text-xl leading-relaxed text-white/70 font-medium space-y-6">
                <p>
                  具備品牌話題操作、社群成長與商業變現經驗，擅長從 <span className="text-white font-black underline decoration-orange-500 underline-offset-8">話題創造到營收轉換</span>，建立可持續產生收益的行銷模式。
                </p>
                <p>
                  過去 5 年負責品牌社群、KOL合作與活動發想執行，成功打造多項 <span className="text-white font-black">百萬級成果</span>，包含社群導購營收、Vtuber合作變現及長期活動營運。
                </p>
                <p>
                  擅長結合創意與受眾心理設計內容與互動，熟悉從企劃發想到執行落地，能將話題轉為流量，並進一步轉化為穩定收益。
                </p>
              </div>
              <div className="pt-6">
                 <a href="#contact" className="inline-flex items-center gap-3 text-orange-500 font-black uppercase tracking-widest text-sm group">
                  獲取詳細履歷 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="projects" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-24"
            >
              <div className="inline-block px-4 py-1 bg-white/5 border border-white/10 text-white/50 text-[10px] font-black uppercase tracking-widest mb-6">
                Selected Work
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 uppercase">作品案例</h2>
              <p className="text-white/40 text-xl font-medium">從線下活動到虛擬商機，展示多維度的行銷實戰能力。</p>
            </motion.div>

            <div className="grid gap-40">
              {PROJECTS.map((project, index) => (
                <motion.div 
                  key={project.id}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`flex flex-col gap-16 ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
                >
                  {/* Image Block */}
                  <div className="w-full md:w-3/5 group relative">
                    <div className="aspect-[16/9] overflow-hidden rounded-xl bg-white/5">
                      {/* 替換圖片：請將 src 更改為您的真實作品圖片連結 ({project.title}) */}
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Shadow Decoration */}
                    <div className="absolute -inset-4 bg-orange-600/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none -z-10" />
                  </div>

                  {/* Content Block */}
                  <div className="w-full md:w-2/5 flex flex-col justify-center">
                    <div className="text-orange-500 text-[10px] font-black uppercase tracking-widest mb-4">
                      {project.category}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black mb-8 leading-tight uppercase tracking-tight">
                      {project.title}
                    </h3>
                    <div className="space-y-6 mb-10">
                      <p className="text-white/60 leading-relaxed font-medium">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-white/50">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      {project.links.map(link => (
                        <a 
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-6 py-3 border border-white/20 text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all"
                        >
                          <link.icon className="w-4 h-4" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <div className="inline-block px-4 py-1 bg-white/5 border border-white/10 text-white/50 text-[10px] font-black uppercase tracking-widest mb-6 uppercase">
                Expertise & Toolkit
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 uppercase">技能專長</h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10">
              {SKILLS.map((skill, i) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-black p-10 flex flex-col items-center text-center group hover:bg-orange-600 transition-colors duration-500"
                >
                  <skill.icon className="w-8 h-8 mb-6 text-orange-500 group-hover:text-white transition-colors" />
                  <span className="text-xs font-black uppercase tracking-widest leading-tight">{skill.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-44 px-6 relative overflow-hidden text-center">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-orange-600/10 blur-[160px] rounded-full pointer-events-none -z-10" />
           
           <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-[6rem] font-black tracking-tighter leading-none mb-12 uppercase">
                期待與您的品牌 <br />
                <span className="text-orange-500 italic">共創成長</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/40 mb-16 font-medium max-w-2xl mx-auto">
                期待將流量、話題與轉換能力，帶進下一個品牌成長故事。
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                <a 
                  href="mailto:your-email@example.com" 
                  className="px-12 py-6 bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-orange-500 hover:text-white transition-all flex items-center gap-3 group"
                >
                  <Mail className="w-5 h-5" />
                  即刻聯絡我
                </a>
                <div className="flex gap-4">
                   <a href="#" className="p-6 border border-white/10 hover:bg-white/5 transition-all rounded-full">
                     <Instagram className="w-6 h-6" />
                   </a>
                   <a href="#" className="p-6 border border-white/10 hover:bg-white/5 transition-all rounded-full">
                     <Github className="w-6 h-6" />
                   </a>
                </div>
              </div>
            </motion.div>
           </div>
        </section>

      </main>

      <footer className="py-12 border-t border-white/5 text-center px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                <span className="text-black text-xs font-bold uppercase tracking-widest">竹</span>
             </div>
             <span className="text-sm font-black uppercase tracking-widest">PORTFOLIO.</span>
          </div>
          <p className="text-white/20 text-[10px] uppercase font-bold tracking-[0.2em]">
            © 2026 Designed & Built by 陳彥竹. Powered by Innovation.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-bold text-white/50 hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-[10px] font-bold text-white/50 hover:text-white transition-colors uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
