import { motion } from "motion/react";
import { MapPin, Phone, Mail, PhoneCall } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col">
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 md:py-20">
        {/* Hero Section */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight mb-4">Contact Us</h1>
          <p className="text-slate-600 text-lg">We are here to help you with your cleaning needs. Reach out to our team of professionals today for a sparkling clean space.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl p-8 shadow-sm border border-slate-200"
          >
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1 text-slate-700">Full Name</label>
                  <input className="w-full rounded-lg border-slate-200 focus:ring-[#0df259] focus:border-[#0df259] p-3" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium px-1 text-slate-700">Email Address</label>
                  <input className="w-full rounded-lg border-slate-200 focus:ring-[#0df259] focus:border-[#0df259] p-3" placeholder="john@example.com" type="email" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium px-1 text-slate-700">Service Required</label>
                <select className="w-full rounded-lg border-slate-200 focus:ring-[#0df259] focus:border-[#0df259] p-3">
                  <option>Full House Deep Cleaning</option>
                  <option>Kitchen Cleaning</option>
                  <option>Bathroom Sanitization</option>
                  <option>Sofa & Carpet Shampooing</option>
                  <option>Commercial Cleaning</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium px-1 text-slate-700">Your Message</label>
                <textarea className="w-full rounded-lg border-slate-200 focus:ring-[#0df259] focus:border-[#0df259] p-3" placeholder="Tell us about your cleaning requirements..." rows={4}></textarea>
              </div>
              <button className="w-full py-4 bg-[#0df259] text-slate-900 font-bold rounded-lg hover:shadow-lg hover:brightness-105 transition-all" type="submit">
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Details & Map Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            {/* Direct Contact Cards */}
            <div className="grid grid-cols-1 gap-4">
              {[
                { icon: MapPin, title: "Our Office", details: "J - 4, Shree Ram Trade Center, Labour Chock, J Block, Bisanpura, Sector 58, Noida-201301, Uttar Pradesh" },
                { icon: Phone, title: "Phone Support", details: "+91 98110 12345", sub: "Open until 11:45 PM" },
                { icon: Mail, title: "Email Us", details: "info@suryacleaning.com", sub: "support@suryacleaning.com" }
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 rounded-xl border border-slate-200 bg-white shadow-sm">
                  <div className="p-3 bg-[#0df259]/10 rounded-lg text-[#0df259]">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600 text-sm">{item.details}</p>
                    {item.sub && <p className="text-slate-600 text-sm">{item.sub}</p>}
                  </div>
                </div>
              ))}
            </div>

            {/* Map Integration */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 shadow-md">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.463584346549!2d77.35142931508226!3d28.60910338242754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce56623666667%3A0x4242424242424242!2sSurya%20Deep%20Cleaning%20Service!5e0!3m2!1sen!2sin!4v1710150000000!5m2!1sen!2sin&q=J+-+4,+Shree+Ram+Trade+Center,+Labour+Chock,+J+Block,+Bisanpura,+Sector+58,+Noida-201301,+Uttar+Pradesh"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Surya Deep Cleaning Service Location"
              ></iframe>
            </div>
          </motion.div>
        </div>

        {/* Request a Callback Section */}
        <div className="mt-16 bg-[#0df259]/10 border border-[#0df259]/20 rounded-xl p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 text-[#0df259] opacity-20 pointer-events-none">
            <PhoneCall className="w-32 h-32" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-black mb-4">Request a Callback</h2>
            <p className="text-slate-700 mb-8">Prefer a phone conversation? Leave your number and our cleaning consultants will call you back within 15 minutes to discuss your requirements and provide a free quote.</p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input className="flex-1 rounded-lg border-slate-200 py-3 px-4 focus:ring-[#0df259] focus:border-[#0df259]" placeholder="Enter your mobile number" type="tel" />
              <button className="bg-[#0df259] text-slate-900 font-bold px-8 py-3 rounded-lg hover:brightness-105 shadow-md whitespace-nowrap">
                Call Me Back
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
