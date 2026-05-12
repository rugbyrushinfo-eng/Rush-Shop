import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Send, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-rugby-gold p-1 rounded-sm">
                <Zap className="w-6 h-6 text-black fill-current" />
              </div>
              <span className="text-2xl font-display uppercase tracking-tighter text-white">
                Rugby<span className="text-rugby-gold">Rush</span>
              </span>
            </div>
            <p className="text-white/40 mb-8 leading-relaxed">
              Cape Town's premier rugby lifestyle hub. Bringing you the best gear, the grittiest content, and the ultimate club atmosphere since 2024.
            </p>
            <div className="flex items-center gap-4">
              <SocialIcon icon={<Facebook className="w-5 h-5" />} href="#" />
              <SocialIcon icon={<Instagram className="w-5 h-5" />} href="#" />
              <SocialIcon icon={<Twitter className="w-5 h-5" />} href="#" />
              <SocialIcon icon={<Youtube className="w-5 h-5" />} href="#" />
            </div>
          </div>

          <div>
            <h4 className="text-white font-display text-lg uppercase mb-6 tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <FooterLink href="#shop">Shop Boots</FooterLink>
              <FooterLink href="#shop">Club Jerseys</FooterLink>
              <FooterLink href="#shop">Training Gear</FooterLink>
              <FooterLink href="#blog">Match Reports</FooterLink>
              <FooterLink href="#blog">Gear Reviews</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display text-lg uppercase mb-6 tracking-wider">Support</h4>
            <ul className="space-y-4">
              <FooterLink href="#">Shipping Info</FooterLink>
              <FooterLink href="#">Returns</FooterLink>
              <FooterLink href="#">Affiliate Info</FooterLink>
              <FooterLink href="#">Contact Us</FooterLink>
              <FooterLink href="#">Privacy Policy</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-display text-lg uppercase mb-6 tracking-wider italic">Join The Huddle</h4>
            <p className="text-white/40 mb-6 text-sm">Get exclusive deals, Cape Town club news, and the latest gear drops direct to your inbox.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email address"
                className="w-full bg-white/5 border border-white/10 rounded-sm py-4 pl-4 pr-12 text-white placeholder:text-white/20 focus:outline-none focus:border-rugby-gold transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-rugby-gold text-black px-3 rounded-sm hover:bg-white transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white/30">
          <div>© 2024 Rugby Rush Media. All rights reserved.</div>
          <div className="flex gap-8">
            <span>Affiliate Disclosure</span>
            <span>Terms of Service</span>
          </div>
          <div className="flex items-center gap-2">
            Built for <span className="text-white/60">Rugby Enthusiasts</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a 
      href={href}
      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-rugby-gold hover:border-rugby-gold transition-all"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a href={href} className="text-sm text-white/40 hover:text-white transition-colors">
        {children}
      </a>
    </li>
  );
}
