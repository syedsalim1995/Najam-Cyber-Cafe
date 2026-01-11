
import React, { useState } from 'react';
import { Language } from './types';
import { SERVICE_GROUPS, RATE_LIST, TRANSLATIONS } from './constants';
import AIChat from './components/AIChat';

const Logo: React.FC<{ className?: string }> = ({ className = "" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="relative flex items-center justify-center">
      <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
        <i className="fa-solid fa-desktop text-white text-xl"></i>
      </div>
      <div className="absolute -top-1 -right-1 flex flex-col gap-0.5">
        <div className="w-4 h-1 bg-orange-400 rounded-full rotate-45 origin-left ml-2"></div>
        <div className="w-3 h-1 bg-green-500 rounded-full rotate-45 origin-left ml-1"></div>
        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full ml-1 mt-0.5"></div>
      </div>
    </div>
    <div className="flex flex-col leading-none">
      <span className="text-white font-bold text-sm tracking-widest uppercase">Najam Online</span>
      <span className="text-white font-black text-2xl tracking-tighter uppercase">Workshop</span>
    </div>
  </div>
);

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');

  const toggleLanguage = () => {
    setLang(prev => (prev === 'en' ? 'hi' : 'en'));
  };

  return (
    <div className={`min-h-screen bg-[#05161A] text-white ${lang === 'hi' ? 'font-hindi' : ''}`}>
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-[#05161A]/90 backdrop-blur-md border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Logo className="scale-75 sm:scale-100 origin-left" />
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex gap-8 font-semibold text-gray-300">
              <a href="#rates" className="hover:text-orange-400 transition-colors uppercase text-xs tracking-widest">Rate List</a>
              <a href="#services" className="hover:text-orange-400 transition-colors uppercase text-xs tracking-widest">{TRANSLATIONS.ourServices[lang]}</a>
              <a href="#contact" className="hover:text-orange-400 transition-colors uppercase text-xs tracking-widest">{TRANSLATIONS.contactUs[lang]}</a>
            </div>
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-5 py-2.5 rounded-full border border-white/20 transition-all text-xs font-bold text-white uppercase tracking-wider"
            >
              {lang === 'en' ? 'हिंदी' : 'English'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none uppercase tracking-tighter italic">
              NAJAM ONLINE<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-200">
                WORKSHOP
              </span>
            </h1>
            <p className="text-2xl font-bold text-orange-400 mb-10 tracking-[0.3em] uppercase opacity-90">
              "{TRANSLATIONS.heroSubtitle[lang]}"
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-5">
              <a href="#contact" className="bg-orange-500 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-orange-500/40 group">
                {lang === 'en' ? 'Get Started' : 'शुरू करें'}
                <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
              </a>
              <a href="tel:+919307574957" className="bg-white/5 border-2 border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                <i className="fa-solid fa-phone-volume text-orange-400"></i>
                {lang === 'en' ? 'Call Now' : 'अभी कॉल करें'}
              </a>
            </div>
            <div className="mt-8">
              <a href="#rates" className="text-gray-500 hover:text-orange-400 font-bold uppercase tracking-[0.2em] text-[10px] transition-colors inline-flex items-center gap-2">
                <span className="w-8 h-[1px] bg-gray-700"></span>
                View Digital Rates
              </a>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-xl">
            <div className="bg-[#0A1F24] p-6 rounded-[2.5rem] border border-white/10 shadow-2xl relative">
              <div className="absolute -top-4 -left-4 bg-orange-500 text-white px-4 py-1 rounded-lg font-black text-xs tracking-tighter italic">OPEN NOW</div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400">
                    <i className="fa-solid fa-user-tie"></i>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500">Owner</p>
                    <p className="font-black text-sm">{TRANSLATIONS.owner[lang]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400">
                    <i className="fa-solid fa-clock"></i>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500">Business Hours</p>
                    <p className="font-black text-sm">10:30 AM - 11:30 PM (All Days)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="rates" className="py-24 bg-white text-gray-900 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#05161A] uppercase tracking-tighter italic mb-2">Digital Rate Card</h2>
            <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-500 font-bold uppercase text-xs tracking-widest">Quality services at honest prices</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {RATE_LIST.map((cat, i) => (
              <div key={i} className="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-black text-orange-600 mb-8 uppercase tracking-tight flex items-center gap-3">
                  <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                  {cat.category}
                </h3>
                <div className="space-y-6">
                  {cat.items.map((item, j) => (
                    <div key={j} className="flex justify-between items-end border-b border-gray-200 pb-3 group">
                      <div>
                        <p className="font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{item.label}</p>
                        {item.note && <p className="text-[10px] text-gray-400 uppercase font-black">{item.note}</p>}
                      </div>
                      <p className="text-2xl font-black text-[#05161A] italic">{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-gray-400 font-bold text-[10px] uppercase tracking-widest">
            * Bulk work rates negotiable. Rates subject to change.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-[#05161A] uppercase tracking-tighter italic mb-4">
              CSC & Digital Hub
            </h2>
            <p className="text-gray-500 max-w-lg mx-auto font-medium">All Government & citizen services available as per rules.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SERVICE_GROUPS.map((group, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-[#05161A]/5 rounded-xl flex items-center justify-center text-orange-500 text-lg">
                    <i className={`fa-solid ${group.icon}`}></i>
                  </div>
                  <h3 className="text-lg font-black text-[#05161A] uppercase tracking-tight">{group.title}</h3>
                </div>
                <ul className="space-y-3 flex-1">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs text-gray-600 font-bold uppercase tracking-tight">
                      <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500 shrink-0">
                        <i className={`fa-solid ${item.icon} text-[12px]`}></i>
                      </div>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-[#05161A]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-black text-white mb-12 uppercase tracking-tighter italic">Connect With Us</h2>
              <div className="space-y-4">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                  <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-xl">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Call/WhatsApp</p>
                    <a href="tel:+919307574957" className="text-lg font-black hover:text-orange-400 block">+91 93075 74957</a>
                  </div>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                  <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center text-white text-xl">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Email</p>
                    <a href="mailto:najamonlineworkshop@gmail.com" className="text-sm font-bold text-gray-300 hover:text-orange-400">najamonlineworkshop@gmail.com</a>
                  </div>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center gap-6">
                  <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-white text-xl">
                    <i className="fa-solid fa-map-pin"></i>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-500 tracking-widest">Address</p>
                    <p className="text-sm font-bold text-gray-300">SYED MANSION, Gali No. 04, Jameel Colony, Amravati 444601</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-[450px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3727.4277!2d77.74102283067903!3d20.94350129063402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDU2JzM2LjYiTiA3N8KwNDQnMjcuNyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[15px] border-[#05161A]/50 rounded-[3rem]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#05161A] px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 opacity-50 text-center md:text-left">
          <Logo className="grayscale scale-75" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} Najam Online Workshop | {TRANSLATIONS.owner[lang]}
            </p>
            <p className="text-[8px] uppercase tracking-[0.2em] mt-1 text-gray-500">Jameel Colony, Transport Nagar, Amravati</p>
          </div>
        </div>
      </footer>

      {/* AI Chat Support */}
      <AIChat lang={lang} />
    </div>
  );
};

export default App;
