import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Calendar, BadgeCheck, Leaf, Zap, DollarSign } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Sofa & Upholstery",
      icon: "weekend",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5JpWqSlGz2o-PXOpUKU4dXAW4UdxQEaKg1-GfpElnin4Rck8gbPC1sppzze84k5ZDCDMFqcIF3TUwhZ_ptUf7gz2Ncf7wz641lK9KbenXJF1Bbb6zkDNF0y0BOwFCWkE5ty-8rM9zWflFUFR9BEwErvEBdj7Kmh92ZL5WglGuNPUOMGTt9EL4JvDIkuXlY_rKrfju8PUgsgBLQUZZvQXXC1YfszXcI_T0Ti79sRCMDELje5iETLAxxpIcdj6S_BcumsTOJqQhqzw",
      desc: "Restore the vibrance of your sofas with our injection-extraction deep cleaning process that removes deep-seated dust and stains.",
      pricing: [
        { label: "3-Seater Sofa", price: "$49" },
        { label: "5-Seater Sofa", price: "$79", featured: true },
        { label: "Large Sectional", price: "$119" }
      ],
      btnText: "Book Sofa Cleaning"
    },
    {
      title: "House Deep Cleaning",
      icon: "home_work",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7chgry7d5rbZoYdY1dX6pDFKRhfBhCHo8bek3jbQQ0pKgbgVbhD4rEK-98XIi9wRinz9XZEtqpTagpCj8gdsKGTbKsl6REAbPNtNTIRoz2TLbrR4VeLk5OafVBlhrNHvwsb6YaNTFllvO4tB1ux5dzlxAaF-CYuC9IA6HgT1fo_OGQGHKqeMa48wdjsobRXVj9nD0kE7rThiHjzCdp0M1DdxA3Cs6T6tpZCxn9tc7gXLvg-aSpEqu8kLdSubuT7Xh0C_uwyl_Ljk",
      desc: "A comprehensive top-to-bottom cleaning of your entire home, covering windows, walls, floors, and every hidden corner.",
      pricing: [
        { label: "1 BHK / Studio", price: "$149" },
        { label: "2 BHK Apartment", price: "$199", featured: true },
        { label: "3 BHK+ Villa", price: "$299+" }
      ],
      btnText: "Book Full House"
    },
    {
      title: "Kitchen Cleaning",
      icon: "restaurant",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuALevwarQJAbXyFxHJFtQBO-4gBk_WlEgbTB5nQFFf09qt5VdN__jfiT-t9g-FmlfTvocgg0uYEqrh_uS9UrwCD6mFx9hTZBkgV2rUppRLSNkmqMv7sfzHt50e8orGBxQpIA-6W9fZVZiW71V2e2StguS-hvTwnX99QIx2pnR39IVnsY2Puw2DFkHQoNWVnQblz6VAnvE9t7EM1vlcy6HkFl-q_s_BHRAEb7nJKDi6q3CvfQv7nPV30bSM9PEPFaZ3D1dJ35qqBH3Y",
      desc: "Removal of oil & grease from tiles, cabinets, and appliances. Chimney and exhaust cleaning included for a hygienic cooking space.",
      pricing: [
        { label: "Standard Kitchen", price: "$69" },
        { label: "Premium (Incl. Appliances)", price: "$99", featured: true },
        { label: "Commercial Kitchen", price: "Custom" }
      ],
      btnText: "Book Kitchen Care"
    },
    {
      title: "Bathroom Sanitization",
      icon: "sanitizer",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvjzQ2wFl6wLcfHUDHPELbpRLWuUIG_FNWUh78qD2PsrBTl7mudrtL6_Ml5jJZKqTAc4sG0SDVil5vK3sidUJCcgJY1zPgeQU1bQ4XuUP7VyCGby5_8DWXWScxCjwwq3ySuVUfh1CqtPbI2KpQBzykr_r6LH1XlhUTiI5UCZCwhLBtTsyeHeE99l1jCaH3UybQ-iyvWWB92PDLEn73hcnp9ET92m9tzvTfxe8iaO5Mnies54CDoD4ugljkeqMs3Y3B-n8yogxMwX8",
      desc: "Deep scrubbing of tiles, descaling of taps and showers, and thorough disinfection of all surfaces to eliminate germs.",
      pricing: [
        { label: "1 Bathroom", price: "$39" },
        { label: "2 Bathrooms", price: "$69", featured: true },
        { label: "Full House (All)", price: "$129" }
      ],
      btnText: "Book Sanitization"
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <span className="text-[#0df259] font-bold tracking-widest uppercase text-xs">Our Expertise</span>
          <h1 className="text-4xl md:text-5xl font-black mt-4 mb-6 leading-tight">Professional Cleaning Services for Your Home</h1>
          <p className="text-slate-600 text-lg">We provide specialized deep cleaning solutions using eco-friendly materials and advanced equipment to ensure a germ-free environment.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((service, idx) => (
            <motion.section 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-xl border border-slate-100 group"
            >
              <div className="h-48 bg-slate-200 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10"></div>
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={service.img} 
                  alt={service.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-6 z-20 flex items-center gap-2">
                  <h3 className="text-white text-2xl font-bold">{service.title}</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                <div className="space-y-4 mb-8">
                  {service.pricing.map((p) => (
                    <div 
                      key={p.label}
                      className={`flex items-center justify-between p-3 rounded-lg ${p.featured ? 'bg-slate-50 border-2 border-[#0df259]/20' : 'bg-slate-50'}`}
                    >
                      <span className="font-medium">{p.label}</span>
                      <span className="text-[#0df259] font-bold">{p.price}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full bg-[#0df259] text-slate-900 py-4 rounded-xl font-bold hover:shadow-xl hover:shadow-[#0df259]/30 transition-all flex items-center justify-center gap-2">
                  <Calendar className="w-5 h-5" />
                  {service.btnText}
                </button>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Trust Features */}
        <div className="bg-[#0df259]/10 rounded-2xl p-8 md:p-12 mb-20 border border-[#0df259]/20">
          <h2 className="text-3xl font-black mb-10 text-center">Why Choose Surya Deep Cleaning?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: BadgeCheck, title: "Verified Experts", desc: "Background checked and highly trained staff." },
              { icon: Leaf, title: "Eco-Friendly", desc: "Safe chemicals for children and pets." },
              { icon: Zap, title: "Advanced Gear", desc: "High-power vacuum and steam cleaners." },
              { icon: DollarSign, title: "Upfront Pricing", desc: "No hidden costs. Transparent service fees." }
            ].map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="bg-[#0df259] p-4 rounded-full mb-4">
                  <feature.icon className="w-6 h-6 text-slate-900" />
                </div>
                <h4 className="font-bold mb-2">{feature.title}</h4>
                <p className="text-sm text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-10 md:p-20 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-6 relative z-10">Ready for a Sparkling Clean Home?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">Get 10% off on your first full house deep cleaning booking. Our teams are available 7 days a week.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link to="/contact" className="w-full sm:w-auto bg-[#0df259] text-slate-900 px-10 py-5 rounded-xl font-black text-lg hover:scale-105 transition-transform shadow-xl shadow-[#0df259]/20 text-center">
              Schedule Your Cleaning
            </Link>
            <button className="w-full sm:w-auto border border-white/20 bg-white/5 backdrop-blur px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">
              View Portfolio
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
