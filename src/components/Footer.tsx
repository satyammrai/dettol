import { Link } from "react-router-dom";
import { Sparkles, MapPin, Phone, Mail, Share2, Globe, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 px-6 py-16 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-[#0df259] text-slate-900">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                Surya <span className="text-[#0df259]">Cleaning</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              Noida's most trusted deep cleaning service provider. We are committed to hygiene, quality, and your absolute comfort.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-[#0df259] hover:text-slate-900 transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-[#0df259] hover:text-slate-900 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-[#0df259] hover:text-slate-900 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-xs text-slate-900">Quick Links</h4>
            <ul className="space-y-4 text-sm text-slate-600">
              <li><Link to="/" className="hover:text-[#0df259] transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-[#0df259] transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="hover:text-[#0df259] transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-[#0df259] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-xs text-slate-900">Contact Info</h4>
            <ul className="space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0df259] shrink-0" />
                <span>J - 4, Shree Ram Trade Center, Labour Chock, J Block, Bisanpura, Sector 58, Noida-201301, Uttar Pradesh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#0df259] shrink-0" />
                <span>+91 98110 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#0df259] shrink-0" />
                <span>info@suryacleaning.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-[#0df259] shrink-0" />
                <span>Open until 11:45 PM</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-xs text-slate-900">Our Location</h4>
            <div className="overflow-hidden rounded-xl border border-slate-200 aspect-video relative">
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
          </div>
        </div>
        <div className="mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
          <p>© 2024 Surya Deep Cleaning Service. All rights reserved. Designed for Excellence.</p>
        </div>
      </div>
    </footer>
  );
}
