import { motion } from "motion/react";
import { Leaf, Droplets, Wind, ShieldCheck, Search, Sparkles, ShieldPlus, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD9-UPJEwrnqqZHm7RPCs0M8YcFDWyqtfYDq_T1nHA6jU-LGEk8xUmmDcvjpr2K7JtlUoTXnVkqWhb97ID2GrbXExZPo8-oBGtMZ490h-tracXP_nt12ljmh_Q56PkkpDUn5bU00B-jAUTupxUfdQu57FYt0ydIEZB0viQLrK0Lmqhdv3u83-dOCNv2IZGQNpsIjxlsQ2YBOZMh8TyF7Aoy5TYtCqRBQndbSJPzJnZfiQGFV22VSzDLxeAdWSbn1KAYopL8M4KKunU')" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 h-full flex flex-col justify-end pb-16 text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-4xl md:text-6xl font-black tracking-tight mb-4"
          >
            About Surya Deep Cleaning
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/90 text-lg md:text-xl max-w-2xl"
          >
            Restoring the sparkle to Noida's homes since 2008 with passion and precision.
          </motion.p>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[#0df259] font-bold tracking-widest uppercase text-sm">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-black leading-tight">Our Journey in Noida</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded with a vision to transform homes across Noida, Surya Deep Cleaning started in 2008 as a small team dedicated to perfection. With over 16 years of experience, what began as a local neighborhood initiative has grown into the city's most trusted partner for premium cleaning.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              We understood early on that a home isn't just a place—it's a sanctuary. Our growth is built on the word-of-mouth recommendations of thousands of satisfied families who value our attention to detail and unwavering reliability.
            </p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#0df259]/10">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLcBtkhk-QD0q4SsDW40IB1Ck6iORHWCiUtshMH2PALq8pIhd5ncNxTgX4w9iyec6AKO1zxggF8iGJT6ngiytTVxSZUmL8ZmkktxoEtscyIcWa8ahc4LWSgfbnMrWE5k8B5MooQFfH5DhWc0_UvfO07SyIvO7f3Sy9L0zjC9q4n8zXueNvUt8DEa9YvGm-QSnSIGdSa3wT1LhVAvbGKhdY5D4wTV3kvGSigce_1QuR9qFbD983vQl9fUtmMa0zaSwNSQxd3Ad_SPA" 
              alt="Cleaning professionals" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0df259] rounded-full mb-4">
            <Leaf className="text-slate-900 w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black">Our Eco-Friendly Mission</h2>
          <p className="text-xl text-slate-600">
            We believe in a clean home that doesn't come at the cost of the environment. Our "Green Clean" initiative uses 100% biodegradable, non-toxic detergents that are safe for your children, pets, and the planet.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            {[
              { icon: ShieldCheck, label: "Pet & Kid Safe" },
              { icon: Leaf, label: "Biodegradable" },
              { icon: Droplets, label: "Water Efficient" },
              { icon: Wind, label: "Non-Toxic" }
            ].map((item) => (
              <div key={item.label} className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <item.icon className="text-[#0df259] w-6 h-6 mx-auto mb-2" />
                <p className="font-bold text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-4">The Surya Process</h2>
            <p className="text-slate-600">Precision in every step to ensure your satisfaction.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "1", title: "Inspect", icon: Search, desc: "We evaluate the space and identify high-priority areas that need extra attention." },
              { num: "2", title: "Clean", icon: Sparkles, desc: "Deep grime removal using specialized eco-friendly equipment and solutions." },
              { num: "3", title: "Sanitize", icon: ShieldPlus, desc: "Upholstery and surfaces are treated to eliminate 99.9% of bacteria and allergens." },
              { num: "4", title: "Final Check", icon: CheckCircle, desc: "Our supervisor performs a walkthrough with you to ensure perfection." }
            ].map((step) => (
              <div key={step.num} className="text-center space-y-4">
                <div className="w-16 h-16 bg-[#0df259] text-slate-900 rounded-2xl flex items-center justify-center mx-auto text-2xl font-black">{step.num}</div>
                <h3 className="text-xl font-bold text-[#0df259]">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-black mb-2">Meet Our Leaders</h2>
              <p className="text-slate-600">The faces behind our commitment to cleanliness.</p>
            </div>
            <button className="bg-[#0df259] hover:bg-[#0df259]/90 text-slate-900 font-bold py-3 px-8 rounded-xl transition-all">Join Our Team</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { name: "Rajesh Kumar", role: "Founder & Operations", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-qEENsKwE98r8AzCNKh-aH7wiHLn2fSKrDs7hgPNhwLXJd1MjI5wfVq5gx0RTk070O2l9qPuAxHvcfbzuCGMxTNfNsztqquo9s5A3InYvPuzGvuHdK-3FNilpgaCu5kaYsNx-LgrPYqxi2hPmdchVLTjBu3ETcGS5qLsigHgrZQU5j1pUCbArTtJ0hzekIuHmCBIq7s6wKqEnhD3v-nj9OTvoc5I_3SvHtB_h34H7fzyAdFOrERnG-UGFruVJlgWi_rJQTDUGTdU" },
              { name: "Priya Sharma", role: "Quality Assurance Lead", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjAa2CKmlm_VeIAkKOnAvHTV2yBHAkFfPwof2UvTadsQ3J8DbPFKTEgaZ0aIES4ehAYUOUoMSCZI2AJKiZ-ydM6cBZE7F6bXTfhIvn0JwrM2qix-5NorN2clAeMKMCz6YJbaFM4Ypf8htO5oHHmxgFc35fnyGXMzsuCZtWwCIjYTe9xayqIFAdeBgkPffCIKB8Ch73U3UqXsNWZ4WQdERSxZDnBtTGzqbC4NUrU2yMOr7YndSPX1d6guQGrfQZCQpjXpgoiofgRf0" },
              { name: "Vikram Singh", role: "Training Manager", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAMFpw4oz5I7Eb9vHRd4VJXypci86JRNbzX2Tfha_RgPTC-faZyulxriXQInRIxm-5X5EI_CW8RzQXL2QixwEw7qqmT77Gwezk0iXs_b-9-5lRodpuquUNlO5qI3_UvCM2Am2H_zSsBwxlCZyvK8z64x_kLknVkE7aJeXK2Y6oDpCgcDHXMCZ_iQnr0oqkAuyPOnFqPHi55Dazgku-Eb5OEDtQ-QbzZ2FGDShVIk3M5W64l6sO6E18V7bHOTpPUVyzNLvUnidXhYc" }
            ].map((member) => (
              <div key={member.name} className="group bg-white border border-slate-100 rounded-3xl p-6 transition-all hover:shadow-xl">
                <div className="h-64 w-full rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="text-xl font-bold">{member.name}</h4>
                <p className="text-[#0df259] font-medium text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
