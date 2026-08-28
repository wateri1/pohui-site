import { motion, useReducedMotion } from 'motion/react'
import catImg from '../кот.png'

export default function App() {
  const reduce = useReducedMotion();

  return (
    <div className="min-h-[100dvh] bg-[#09090b] text-white overflow-hidden selection:bg-[#FFEA00] selection:text-black">
      
      {/* 1. HERO SECTION */}
      <section className="flex flex-col pt-8 md:pt-16 px-6 md:px-12 max-w-[1600px] mx-auto min-h-[100dvh]">
        {/* Top Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 md:pb-8 border-b-[6px] border-[#FFEA00] gap-4 md:gap-0">
          <div className="font-mono text-xs md:text-sm uppercase tracking-[0.1em] md:max-w-[220px] leading-snug">
            да я слышал про прокрастинацию
          </div>
          <div className="font-mono text-xs md:text-sm uppercase tracking-[0.1em] md:max-w-[220px] leading-snug text-left md:text-center">
            круто, что у мистера крабса теперь целая франшиза
          </div>
          <div className="font-black text-3xl md:text-5xl tracking-tight text-[#FFEA00] uppercase font-sans">
            СВЭГ.
          </div>
        </header>

        {/* Main Hero Grid */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pt-12 pb-24 items-center relative">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center relative z-20">
            <motion.h1 
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-[3.5rem] sm:text-7xl lg:text-[7rem] xl:text-[8rem] font-black uppercase leading-[0.95] tracking-tight"
            >
              <span className="text-[#FFEA00]">НЕ НУЖНО</span><br/>
              ПЕРЕНОСИТЬ НА<br/>
              ЗАВТРА ТО, ЧТО<br/>
              МОЖНО <span className="text-[#FFEA00]">НАХУЙ</span><br/>
              <span className="text-[#FFEA00]">НЕ ДЕЛАТЬ</span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex flex-col sm:flex-row gap-4"
            >
              <a href="#join" className="bg-[#FFEA00] text-black font-black uppercase text-xl px-8 py-5 hover:bg-white transition-colors border-4 border-transparent hover:border-white active:scale-95 text-center">
                Вступить в клуб
              </a>
              <a href="#about" className="bg-transparent text-white font-black uppercase text-xl px-8 py-5 border-4 border-white hover:bg-white hover:text-black transition-colors text-center">
                Узнать хардкор
              </a>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 relative w-full aspect-[3/4] lg:aspect-auto lg:h-[80vh] flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, rotate: -15, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#FFEA00] z-0 mix-blend-exclusion hidden md:block"
              style={{ clipPath: 'polygon(50% 0%, 75% 40%, 100% 30%, 65% 100%, 80% 100%, 0% 55%, 35% 50%, 15% 10%)' }}
            />
            <motion.img 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              src={catImg} 
              alt="Кот на расслабоне" 
              className="relative z-10 w-full h-full object-cover filter grayscale contrast-150 clip-punk"
            />
          </div>
        </main>
      </section>

      {/* 2. MARQUEE DIVIDER */}
      <section className="w-full bg-[#FFEA00] py-4 overflow-hidden border-y-[6px] border-white flex whitespace-nowrap" id="about">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 12 }}
          className="flex font-black uppercase text-4xl text-black tracking-tight"
        >
          {Array(15).fill("ХВАТИТ НЫТЬ · ИДИ РАБОТАЙ · ").map((text, i) => (
            <span key={i} className="px-4">{text}</span>
          ))}
        </motion.div>
      </section>

      {/* 3. BENTO GRID: MODULES */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 py-32">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tight">
            БАЗА ЗНАНИЙ
          </h2>
          <p className="mt-6 text-xl md:text-2xl font-mono text-zinc-400 max-w-[65ch]">
            Никакой воды. 4 хардкорных модуля, которые перепрошьют твою систему принятия решений.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          {/* Cell 1: Neurobiology */}
          <div className="md:col-span-2 bg-zinc-900 border-4 border-zinc-800 p-8 md:p-12 flex flex-col justify-between group hover:border-[#FFEA00] transition-colors">
            <div className="text-5xl md:text-6xl font-black text-zinc-700 mb-8 md:mb-12">01</div>
            <div>
              <h3 className="text-4xl md:text-5xl font-black uppercase text-white mb-4">Нейробиология лени</h3>
              <p className="font-mono text-lg text-zinc-400">Почему твой мозг сопротивляется сложным задачам и как взломать дофаминовую систему без дешевых трюков.</p>
            </div>
          </div>

          {/* Cell 2: Automation */}
          <div className="md:col-span-1 bg-[#FFEA00] text-black border-4 border-[#FFEA00] p-8 flex flex-col justify-between">
            <div className="text-6xl font-black">02</div>
            <div>
              <h3 className="text-3xl font-black uppercase mb-2">Софт & Среда</h3>
              <p className="font-mono text-sm font-bold">Настройка среды, автоматизация процессов. Как заблокировать отвлекающие факторы на уровне системы.</p>
            </div>
          </div>

          {/* Cell 3: Time-management */}
          <div className="md:col-span-1 bg-zinc-900 border-4 border-zinc-800 p-8 flex flex-col justify-between group hover:border-white transition-colors relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')] bg-repeat" />
            <div className="text-5xl md:text-6xl font-black text-zinc-700 relative z-10 mb-8">03</div>
            <div className="relative z-10">
              <h3 className="text-3xl font-black uppercase text-white mb-4">Тайм-<br/>менеджмент</h3>
              <p className="font-mono text-sm text-zinc-400">Таймблокинг и Pomodoro на стероидах. Безжалостное планирование.</p>
            </div>
          </div>

          {/* Cell 4: Psychology */}
          <div className="md:col-span-2 bg-transparent border-4 border-white p-8 md:p-12 flex flex-col justify-between">
            <div className="text-5xl md:text-6xl font-black text-white/30 mb-8 md:mb-12">04</div>
            <div>
              <h3 className="text-4xl md:text-5xl font-black uppercase text-[#FFEA00] mb-4">Психология</h3>
              <p className="font-mono text-lg text-white max-w-lg">Страх ошибки, паралич перфекциониста и синдром самозванца. Уничтожаем ментальные блоки, которые заставляют тебя откладывать жизнь на завтра.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MASTERMINDS / STAGGER REVEAL */}
      <section className="bg-[#f4f4f5] text-black py-32 border-t-[12px] border-[#FFEA00] relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-black/[0.03] whitespace-nowrap pointer-events-none z-0 tracking-tight">
          NO EXCUSES
        </div>
        
        {/* Background grid pattern */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#80808022_1px,transparent_1px),linear-gradient(to_bottom,#80808022_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          
          <div className="lg:col-span-5 sticky top-24 self-start">
            <div className="w-24 h-6 bg-[#FFEA00] mb-8 clip-punk"></div>
            <h2 className="text-5xl md:text-7xl lg:text-[8rem] font-black uppercase leading-[0.95] tracking-tight">
              ТВОЯ<br/>СТАЯ.
            </h2>
            <div className="mt-12 bg-black text-white p-8 clip-punk border-l-8 border-[#FFEA00]">
              <p className="text-xl font-mono font-bold max-w-md leading-relaxed">
                Никакой «теплой поддержки» и жалости. Жесткая дисциплина, взаимные пинки и дедлайны. Мы собираемся еженедельно, чтобы проверить факты, а не слушать оправдания.
              </p>
            </div>
          </div>
          
          <ul className="lg:col-span-7 grid gap-10">
            {[
              { num: "01", title: "Жесткие дедлайны", desc: "Устанавливаем публичные обязательства. Пропустил дедлайн — объясняешься перед группой." },
              { num: "02", title: "Еженедельные созвоны", desc: "Синхронизация прогресса. Сухие факты, трекинг метрик, план на следующую неделю." },
              { num: "03", title: "Отсутствие оправданий", desc: "Эмпатия здесь не работает. Мы обсуждаем инструменты и решения, а не то, как тебе было грустно." }
            ].map((item, i) => (
              <motion.li 
                key={i}
                initial={reduce ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="border-8 border-black p-8 md:p-12 bg-white relative group transition-transform hover:-translate-y-2"
                style={{ boxShadow: '12px 12px 0px 0px #FFEA00' }}
              >
                <div className="absolute top-0 right-0 bg-black text-[#FFEA00] px-6 py-3 font-black text-3xl border-b-8 border-l-8 border-black">
                  {item.num}
                </div>
                <h4 className="text-3xl md:text-4xl font-black uppercase mb-4 pr-16">{item.title}</h4>
                <p className="font-mono text-lg font-bold text-zinc-600">{item.desc}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. CTA / FORM */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-32 text-center" id="join">
        <h2 className="text-5xl md:text-7xl lg:text-[9rem] font-black uppercase leading-[0.95] tracking-tight mb-16">
          ХВАТИТ<br/><span className="text-[#FFEA00]">ЖДАТЬ</span>
        </h2>
        
        <form className="bg-zinc-900 border-8 border-zinc-800 p-8 md:p-16 text-left relative group hover:border-[#FFEA00] transition-colors max-w-4xl mx-auto clip-punk">
          <div className="absolute top-0 right-0 bg-[#FFEA00] text-black px-6 py-2 font-black text-2xl uppercase tracking-widest border-b-8 border-l-8 border-zinc-900 group-hover:border-[#FFEA00] transition-colors hidden sm:block">Заявка</div>
          
          <div className="flex flex-col gap-12 mt-4">
            <div className="flex flex-col gap-4">
              <label htmlFor="name" className="font-mono text-xl uppercase tracking-widest text-zinc-500">Твое имя</label>
              <input type="text" id="name" className="bg-transparent border-b-8 border-zinc-700 text-3xl md:text-5xl font-black p-2 outline-none focus:border-white transition-colors text-white placeholder:text-zinc-700" placeholder="ИВАН ИВАНОВ" />
            </div>
            
            <div className="flex flex-col gap-4">
              <label htmlFor="telegram" className="font-mono text-xl uppercase tracking-widest text-zinc-500">Твой Telegram (через @)</label>
              <input type="text" id="telegram" className="bg-transparent border-b-8 border-zinc-700 text-3xl md:text-5xl font-black p-2 outline-none focus:border-white transition-colors text-white placeholder:text-zinc-700" placeholder="@USERNAME" />
            </div>

            <button type="button" className="mt-6 bg-[#FFEA00] text-black font-black uppercase text-3xl md:text-5xl px-8 py-8 border-8 border-[#FFEA00] hover:bg-white hover:border-white transition-colors active:scale-95 text-center w-full">
              ОТПРАВИТЬ ЗАЯВКУ
            </button>
          </div>
        </form>
      </section>

      {/* 6. FOOTER */}
      <footer className="w-full border-t-[12px] border-zinc-800 bg-[#09090b] text-white pt-24 pb-12 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-8 flex flex-col">
            <div className="font-black text-5xl md:text-7xl tracking-tight text-white uppercase mb-6 opacity-20">СВЭГ.</div>
            <p className="font-mono text-zinc-500 text-xl max-w-lg">
              Суровый клуб для тех, кто устал откладывать свою жизнь на завтра. Без жалости, без воды, только дисциплина.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col items-start md:items-end justify-end space-y-6 text-left md:text-right">
            <a href="#" className="font-mono text-xl uppercase tracking-widest text-zinc-400 hover:text-[#FFEA00] transition-colors border-b-2 border-transparent hover:border-[#FFEA00]">Политика конфиденциальности</a>
            <a href="#" className="font-mono text-xl uppercase tracking-widest text-zinc-400 hover:text-[#FFEA00] transition-colors border-b-2 border-transparent hover:border-[#FFEA00]">Договор оферты</a>
            <div className="font-mono text-zinc-600 mt-12 uppercase tracking-widest text-sm">
              © {new Date().getFullYear()} СВЭГ.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
