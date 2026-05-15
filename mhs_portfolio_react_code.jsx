import { motion } from 'framer-motion';

function Icon({ children }) {
  return <span className='inline-flex items-center justify-center w-5 h-5 text-cyan-300'>{children}</span>;
}

export default function Portfolio(){
  const imgs = [
    'https://via.placeholder.com/800x600?text=Project+1',
    'https://via.placeholder.com/800x600?text=Project+2',
    'https://via.placeholder.com/800x600?text=Project+3',
    'https://via.placeholder.com/800x600?text=Project+4'
  ];
  const skills = ['SolidWorks','AutoCAD','Technical Drawing','Assembly Design','3D CAD Modelling','Rendering','Manufacturing Concepts','Product Design'];
  const stats = [['Projects','1+','▣'],['Skills','8+','◫'],['Workshop','Hands-on','⚙']];

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#071028] via-[#28104e] to-[#611d56] text-white relative overflow-x-hidden'>
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.22),transparent_20%),radial-gradient(circle_at_85%_25%,rgba(251,146,60,0.22),transparent_20%),radial-gradient(circle_at_50%_85%,rgba(244,114,182,0.18),transparent_25%)]' />

      <header className='px-8 md:px-24 py-6 flex items-center justify-between relative z-20'>
        <div>
          <div className='text-3xl font-black bg-gradient-to-r from-cyan-300 to-orange-300 bg-clip-text text-transparent'>MHS</div>
          <div className='text-xs uppercase tracking-[0.25em] text-zinc-300 mt-1'>Mohammad Hashim Siddique</div>
        </div>
        <a href='https://github.com' className='text-xl'>⌘</a>
      </header>

      <section className='px-8 md:px-24 py-24 relative z-10'>
        <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}}>
          <p className='uppercase tracking-[0.35em] text-cyan-300 text-sm'>Mechanical Engineering Portfolio</p>
          <h1 className='text-6xl md:text-8xl font-bold mt-6 bg-gradient-to-r from-cyan-300 via-orange-300 to-pink-300 bg-clip-text text-transparent'>Mechanical Engineer</h1>
          <p className='text-2xl mt-6 font-semibold'>Mohammad Hashim Siddique</p>
          <p className='text-xl mt-8 max-w-3xl text-zinc-200'>Aspiring mechanical engineer focused on CAD, technical drawings, assemblies, and practical engineering design.</p>
          <div className='mt-10 flex gap-4 flex-wrap'>
            <a href='mailto:hashimsiddique567@gmail.com' className='px-6 py-3 rounded-full bg-cyan-400 text-black flex items-center gap-2'><Icon>✉</Icon>Email Me</a>
            <button className='px-6 py-3 rounded-full bg-white/10 border border-white/20 flex items-center gap-2'><Icon>↓</Icon>Download CV</button>
          </div>
        </motion.div>
      </section>

      <section className='px-8 md:px-24 py-12 grid md:grid-cols-3 gap-6 relative z-10'>
        {stats.map(([t,v,s],i)=>(<div key={i} className='rounded-3xl bg-white/10 p-6 border border-white/10'><div className='mb-4 text-cyan-300 text-xl'>{s}</div><p className='text-3xl font-bold'>{v}</p><p>{t}</p></div>))}
      </section>

      <section className='px-8 md:px-24 py-24 relative z-10'>
        <h2 className='text-4xl font-semibold mb-10 text-orange-200'>Skills & Values</h2>
        <div className='grid md:grid-cols-4 gap-4'>
          {skills.map((s,i)=><div key={i} className='bg-white/10 rounded-2xl p-4 border border-white/10 flex items-center gap-2'><Icon>▸</Icon>{s}</div>)}
        </div>
      </section>

      <section className='px-8 md:px-24 py-24 relative z-10'>
        <h2 className='text-4xl font-semibold mb-12 text-orange-200'>Smart Desk Lamp</h2>
        <div className='grid md:grid-cols-2 xl:grid-cols-4 gap-6'>
          {imgs.map((src,i)=><img key={i} src={src} alt={`Project ${i+1}`} className='rounded-3xl border border-white/10 shadow-2xl' />)}
        </div>
      </section>
      <section id='contact' className='px-8 md:px-24 py-24 relative z-10'>
        <h2 className='text-4xl font-semibold mb-8 text-pink-300'>Get In Touch</h2>
        <div className='max-w-xl space-y-4 bg-white/10 p-8 rounded-3xl border border-white/10'>
          <input placeholder='Your name' className='w-full p-4 rounded-2xl bg-white/10 border border-white/10 outline-none' />
          <input placeholder='Email address' className='w-full p-4 rounded-2xl bg-white/10 border border-white/10 outline-none' />
          <textarea placeholder='Your message' className='w-full p-4 rounded-2xl bg-white/10 border border-white/10 h-36 outline-none' />
          <button className='px-8 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-orange-300 text-black font-semibold'>Send Message</button>
        </div>
      </section>
    </div>
  )
}
