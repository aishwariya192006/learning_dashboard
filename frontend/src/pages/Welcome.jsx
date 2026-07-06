import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-lp-lavender flex flex-col items-center justify-between p-6 overflow-hidden relative">
      {/* Background Illustration Area */}
      <div className="flex-1 w-full flex items-center justify-center relative">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-xs animate-premium-fade">
          <img 
            src="/learning_books_illustration.png" 
            alt="Learning Illustration" 
            className="w-full h-auto drop-shadow-2xl"
          />
        </div>
        
        {/* Subtle Sparkles (CSS) */}
        <div className="absolute top-10 left-10 w-4 h-4 text-white opacity-60">✨</div>
        <div className="absolute top-20 right-20 w-3 h-3 text-white opacity-40">✨</div>
        <div className="absolute bottom-40 left-1/4 w-5 h-5 text-white opacity-30">✨</div>
      </div>

      {/* Content Card */}
      <div className="w-full max-w-md bg-white rounded-[48px] p-10 flex flex-col items-center text-center shadow-card animate-slide-up relative z-10 mb-6">
        <h1 className="text-3xl font-extrabold text-lp-dark mb-4 leading-tight">
          Start Learning <br /> Today
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed mb-10 px-4">
          Unlock knowledge anytime, anywhere with expert-led lessons tailored for your personal growth.
        </p>

        <div className="flex items-center gap-4 w-full">
          <button 
            onClick={() => navigate('/login')}
            className="flex-1 bg-lp-dark text-white py-4 px-8 rounded-full font-bold text-sm transition-transform active:scale-95 shadow-lg"
          >
            Get Started
          </button>
          
          <button 
            onClick={() => navigate('/login')}
            className="w-14 h-14 bg-lp-purple rounded-full flex items-center justify-center transition-transform active:scale-90 shadow-md"
          >
            <ArrowRight className="w-6 h-6 text-lp-dark" />
          </button>
        </div>
      </div>

      {/* Decorative Progress Line (bottom) */}
      <div className="w-32 h-1.5 bg-lp-dark/10 rounded-full mb-2">
        <div className="w-1/3 h-full bg-lp-dark rounded-full"></div>
      </div>
    </div>
  );
};

export default Welcome;
