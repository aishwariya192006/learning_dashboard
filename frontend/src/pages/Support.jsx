import React from 'react';
import { 
  HelpCircle, 
  MessageSquare, 
  Book, 
  Search,
  ChevronRight,
  LifeBuoy,
  FileText,
  ShieldCheck
} from 'lucide-react';

const Support = () => {
  const faqs = [
    { question: "How do I reset my progress?", answer: "Go to Settings > Learning Data and select Reset." },
    { question: "Can I download courses offline?", answer: "Yes, Pro members can download modules via the mobile app." },
    { question: "How to export certificates?", answer: "Visit the Certifications tab and click on the 'Download PDF' icon next to your certificate." }
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">How can we help?</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">Search our knowledge base or contact our team directly for assistance.</p>
        
        <div className="relative pt-4 text-left">
           <Search className="absolute left-6 top-[54px] w-5 h-5 text-slate-400" />
           <input 
             type="text" 
             placeholder="Search for answers..." 
             className="w-full pl-14 pr-6 py-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-[28px] shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-bold shadow-indigo-100/20 dark:shadow-none"
           />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: <LifeBuoy size={28} />, title: "Live Chat", desc: "Speak with our team", btn: "Start Chat" },
          { icon: <FileText size={28} />, title: "Knowledge Base", desc: "Detailed guides & docs", btn: "View Docs" },
          { icon: <ShieldCheck size={28} />, title: "Safety & Privacy", desc: "Your data information", btn: "Read More" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-gray-100 dark:border-slate-800 shadow-sm text-center group cursor-pointer hover:shadow-xl hover:shadow-indigo-500/5 transition-all">
             <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600 transition-transform group-hover:scale-110">
                {item.icon}
             </div>
             <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">{item.title}</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium leading-relaxed">{item.desc}</p>
             <button className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-800 transition-colors">
               {item.btn}
             </button>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[32px] p-10 border border-gray-100 dark:border-slate-800 shadow-sm">
        <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="flex items-center justify-between p-6 bg-gray-50/50 dark:bg-slate-950/20 rounded-2xl border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/30 transition-all">
                <div className="flex items-center space-x-4">
                  <div className="text-indigo-500"><HelpCircle size={20} /></div>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{faq.question}</span>
                </div>
                <ChevronRight size={18} className="text-slate-300 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-indigo-900 rounded-[40px] p-12 text-white text-center relative overflow-hidden shadow-2xl shadow-indigo-500/20 dark:shadow-none">
        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="text-3xl font-black mb-4">Still need help?</h2>
          <p className="text-indigo-100 font-medium mb-8 leading-relaxed">Our support team is available 24/7 to help you with any technical or account queries.</p>
          <button className="px-10 py-4 bg-white text-indigo-900 font-black text-sm rounded-[20px] hover:bg-indigo-50 transition-colors">
             Contact Support Team
          </button>
        </div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Support;
