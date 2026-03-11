import { motion } from "motion/react";
import ReactPlayer from "react-player";
import { useState, useEffect, useRef } from "react";
import { CheckCircle2, PlayCircle, Sofa, Home as HomeIcon, ChefHat, Bath, Leaf, Users, Award, Star } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const playerRef = useRef<any>(null);
  const Player = ReactPlayer as any;

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative px-6 py-12 md:py-24 lg:px-20 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Text Content */}
            <div className="flex flex-col items-start justify-center lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 flex items-center gap-2 rounded-full bg-[#0df259]/10 px-4 py-1.5 text-[#0df259] border border-[#0df259]/20"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">#1 Cleaning Service in Noida</span>
              </motion.div>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl font-black leading-tight text-slate-900 md:text-6xl lg:text-7xl"
              >
                Professional Cleaning <br />Services in <span className="text-[#0df259]">Noida</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 max-w-lg text-lg text-slate-600 md:text-xl"
              >
                We make your home shine! Specialized in Sofa, Carpet, and Deep House Cleaning with high-end equipment and eco-friendly products.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Link to="/contact" className="rounded-xl bg-[#0df259] px-8 py-4 text-base font-bold text-slate-900 shadow-xl shadow-[#0df259]/30 transition-all hover:scale-105 active:scale-95">
                  Get a Free Quote
                </Link>
                <Link to="/services" className="flex items-center gap-2 rounded-xl bg-slate-100 px-8 py-4 text-base font-bold text-slate-900 transition-all hover:bg-slate-200">
                  <PlayCircle className="w-5 h-5" />
                  Our Services
                </Link>
              </motion.div>
            </div>

            {/* Video Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="lg:w-1/2 w-full max-w-[600px] relative"
            >
              <div className="aspect-video w-full rounded-[2rem] bg-slate-900 shadow-2xl shadow-[#0df259]/20 overflow-hidden relative border-4 border-white">
                {isMounted && (
                  <div className="absolute inset-0 w-full h-full">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/IJCEpbIHTa8?autoplay=1&mute=1&loop=1&playlist=IJCEpbIHTa8&controls=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&enablejsapi=1"
                      title="Cleaning Service Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        pointerEvents: 'none'
                      }}
                    ></iframe>
                  </div>
                )}
                {/* Overlay to prevent interaction and add style */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent pointer-events-none"></div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-10 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <img src={`https://picsum.photos/seed/user${i}/32/32`} alt="User" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">500+ Happy Clients</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-slate-50 px-6 py-20 lg:px-20" id="services">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">Our Professional Services</h2>
            <div className="mt-4 mx-auto h-1.5 w-20 rounded-full bg-[#0df259]"></div>
            <p className="mt-6 text-slate-600">Tailored cleaning solutions for every corner of your home.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Sofa, title: "Sofa Cleaning", desc: "Deep stain removal, sanitization, and premium fabric care for all sofa types." },
              { icon: HomeIcon, title: "House Deep Cleaning", desc: "Complete top-to-bottom home sanitization including walls, floors, and windows." },
              { icon: ChefHat, title: "Kitchen Cleaning", desc: "Heavy degreasing, chimney cleaning, and detailed appliance sanitization." },
              { icon: Bath, title: "Bathroom Cleaning", desc: "Hard water stain removal, floor scrubbing, and complete disinfection." }
            ].map((service, idx) => (
              <motion.div 
                key={service.title}
                whileHover={{ y: -5 }}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-8 transition-all hover:border-[#0df259]/50 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#0df259]/10 text-[#0df259] group-hover:bg-[#0df259] group-hover:text-slate-900 transition-colors">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-900 px-6 py-20 text-white lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-black md:text-5xl">Why Choose <span className="text-[#0df259]">Us</span></h2>
              <p className="mt-6 text-slate-400">Experience the best cleaning standards in Noida with our dedicated and background-verified team.</p>
              <div className="mt-10 space-y-8">
                {[
                  { icon: Leaf, title: "Eco-friendly Products", desc: "We use non-toxic, biodegradable chemicals safe for children and pets." },
                  { icon: Users, title: "Experienced Professionals", desc: "Highly trained, punctual, and background-verified cleaning experts." },
                  { icon: Award, title: "100% Satisfaction", desc: "If you're not satisfied, we re-clean at no extra cost. Your trust is our priority." }
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0df259]/20 text-[#0df259]">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold">{item.title}</h4>
                      <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative lg:w-1/2">
              <div className="aspect-square w-full rounded-3xl bg-slate-800 p-2 shadow-2xl overflow-hidden relative">
                <img 
                  className="h-full w-full rounded-2xl object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiMoGNcLM1FotuM8io_c1caWmFzImMtImm_uu3S6O36tANY3Zy03YsUI3BTms9oBZDMaWRUuRLagk8TqYFdPxNFMp_vJYin_uOnUeblCJQL6CCeftOemSz-POulQcxOjU1cu0mal2I2ZZ3P5er6aBfRmhBiq6n0j7lv7jzQRhH2UNCqq1ynkO_YHxTVT49xD2D_OeLFYZ0_5D6kEbu5vhSo4nrJaq0RmqRuLkJv_VdrtV9-R5RN5xQz9JzopnoyH-XRzUxnJc4yQU" 
                  alt="Professional cleaner"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -left-6 rounded-2xl bg-[#0df259] p-6 shadow-xl">
                  <p className="text-4xl font-black text-slate-900">16+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-900">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24 lg:px-20 bg-white">
        <div className="mx-auto max-w-7xl">
            <div className="mb-16 text-center">
              <div className="mb-4 inline-flex items-center gap-1 text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} className={`w-6 h-6 ${i < 4 ? 'fill-current' : 'fill-current opacity-50'}`} />)}
              </div>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">4.5/5 Rated Service</h2>
              <p className="mt-4 text-slate-600">Based on 149+ Ratings on Justdial.com</p>
            </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { name: "Rahul Kapoor", loc: "Sector 15, Noida", text: "The team was very professional and efficient. My sofa looks brand new after their deep cleaning service. Highly recommend!" },
              { name: "Priya Sharma", loc: "Sector 62, Noida", text: "Superb house deep cleaning. They didn't miss a single corner. Very impressed with the eco-friendly products they used." },
              { name: "Amit Verma", loc: "Sector 50, Noida", text: "Excellent chimney and kitchen cleaning. The degreasing was perfect. I will definitely book them again next month." }
            ].map((rev) => (
              <div key={rev.name} className="rounded-2xl bg-slate-50 p-8 shadow-sm border border-slate-100">
                <div className="mb-4 flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-600 italic">"{rev.text}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#0df259]/20 flex items-center justify-center font-bold text-[#0df259]">
                    {rev.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{rev.name}</p>
                    <p className="text-xs text-slate-500">{rev.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
