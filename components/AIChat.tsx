
import React, { useState, useRef, useEffect } from 'react';
import { getChatResponse } from '../services/geminiService';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface AIChatProps {
  lang: Language;
}

const AIChat: React.FC<AIChatProps> = ({ lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const aiResponse = await getChatResponse(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse || '' }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen ? (
        <div className="bg-[#0A1F24] rounded-3xl shadow-2xl w-85 md:w-96 flex flex-col border border-white/10 overflow-hidden animate-in zoom-in duration-200">
          <div className="bg-gradient-to-r from-[#05161A] to-[#112d33] text-white p-5 flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                <i className="fa-solid fa-robot"></i>
              </div>
              <div className="flex flex-col">
                <span className="font-black uppercase tracking-tighter text-sm italic">{TRANSLATIONS.aiSupport[lang]}</span>
                <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online Now</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="bg-white/5 hover:bg-white/10 rounded-xl w-10 h-10 flex items-center justify-center transition-colors">
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>
          
          <div ref={scrollRef} className="h-96 overflow-y-auto p-5 space-y-4 bg-[#05161A]/50">
            {messages.length === 0 && (
              <div className="text-gray-500 text-center py-12 flex flex-col items-center">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 border border-white/10">
                    <i className="fa-solid fa-comments text-2xl text-orange-400"></i>
                </div>
                <p className={`font-bold uppercase tracking-widest text-xs ${lang === 'hi' ? 'font-hindi' : ''}`}>
                  {lang === 'en' ? 'Technician AI at your service' : 'तकनीशियन एआई आपकी सेवा में'}
                </p>
                <p className="text-[10px] mt-2 opacity-50 px-10">Ask me about documentation, pricing, or shop location.</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-[1.5rem] p-4 text-sm font-medium ${m.role === 'user' ? 'bg-orange-500 text-white rounded-tr-none' : 'bg-white/10 border border-white/10 text-gray-200 rounded-tl-none'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 bg-[#05161A] border-t border-white/10 flex gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={TRANSLATIONS.typeMessage[lang]}
              className={`flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:border-orange-500/50 transition-all ${lang === 'hi' ? 'font-hindi' : ''}`}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="bg-orange-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-orange-600 transition-all disabled:opacity-50 shadow-lg shadow-orange-500/20"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-orange-500 text-white w-16 h-16 rounded-[1.5rem] shadow-2xl flex items-center justify-center hover:bg-orange-600 transition-all hover:scale-110 active:scale-95 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <i className="fa-solid fa-bolt text-2xl animate-spin-slow"></i>
          </div>
          <i className="fa-solid fa-comment-dots text-2xl"></i>
        </button>
      )}
    </div>
  );
};

export default AIChat;
