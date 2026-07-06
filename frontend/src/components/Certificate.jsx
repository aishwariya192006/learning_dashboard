import React, { useRef } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { X, Download, Award } from 'lucide-react';

const Certificate = ({ course, user, onClose }) => {
  const certificateRef = useRef(null);

  const handleDownload = async () => {
    if (!certificateRef.current) return;
    
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // Higher resolution
        useCORS: true,
        logging: false
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('landscape', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${user.name.replace(/\s+/g, '_')}_${course.title.replace(/\s+/g, '_')}_Certificate.pdf`);
    } catch (error) {
      console.error('Error generating PDF', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-white/80">
          <h2 className="text-xl font-bold flex items-center text-gray-800">
            <Award className="w-6 h-6 mr-2 text-yellow-500" /> 
            Your Certificate of Completion
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Certificate Preview Area */}
        <div className="flex-1 overflow-auto p-8 bg-gray-100 flex items-center justify-center">
          
          {/* Certificate DOM Element (Hidden overflow wrapper to keep scale manageable on small screens) */}
          <div className="w-[800px] h-[565px] shrink-0 bg-white relative shadow-md overflow-hidden" ref={certificateRef}>
             {/* Certificate Border Details */}
             <div className="absolute inset-4 border-4 border-double border-indigo-900 opacity-90"></div>
             <div className="absolute inset-6 border border-indigo-200"></div>
             
             {/* Watermark/Background Logo */}
             <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                <Award className="w-96 h-96 text-indigo-900" />
             </div>

             {/* Content */}
             <div className="relative h-full flex flex-col items-center justify-center text-center px-16 py-12">
                <div className="mb-8">
                  <h1 className="text-5xl font-serif font-bold text-indigo-900 uppercase tracking-widest">Certificate</h1>
                  <p className="text-xl text-gray-500 font-serif italic mt-2 tracking-wider">OF COMPLETION</p>
                </div>

                <div className="w-24 h-1 bg-yellow-400 mb-8"></div>

                <p className="text-lg text-gray-600 mb-2 font-serif uppercase tracking-widest text-sm">This is to certify that</p>
                <h2 className="text-4xl font-bold text-gray-900 mb-8 font-serif">{user.name}</h2>
                
                <p className="text-lg text-gray-600 mb-2 font-serif uppercase tracking-widest text-sm">Has successfully completed</p>
                <h3 className="text-3xl font-bold text-indigo-700 mb-8 px-8 leading-tight">{course.title}</h3>
                
                <p className="text-gray-500 italic max-w-lg mx-auto">
                  A {course.duration}-hour professional learning program on SkillTrack Learning Platform.
                </p>

                {/* Signatures & Footer */}
                <div className="absolute bottom-16 left-16 right-16 flex justify-between items-end border-t border-gray-200 pt-8 mt-12">
                   <div className="text-center">
                      <div className="text-gray-900 font-serif text-lg italic mb-1">SkillTrack Team</div>
                      <p className="text-sm font-bold text-gray-400 tracking-widest uppercase">Verified Issuer</p>
                   </div>
                   
                   <div className="flex items-center justify-center w-24 h-24 bg-yellow-50 rounded-full border-4 border-yellow-400 shadow-sm relative">
                      <Award className="w-12 h-12 text-yellow-500" />
                      <div className="absolute -bottom-3 bg-white px-2 py-0.5 text-[10px] font-bold text-yellow-600 border border-yellow-200 rounded uppercase">Certified</div>
                   </div>

                   <div className="text-center">
                      <div className="text-gray-900 font-serif text-lg mb-1">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                      <p className="text-sm font-bold text-gray-400 tracking-widest uppercase">Date of Issue</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-end gap-4">
          <button onClick={onClose} className="px-6 py-2.5 font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 rounded-lg transition-colors">
            Close View
          </button>
          <button onClick={handleDownload} className="px-6 py-2.5 font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center shadow-sm">
            <Download className="w-4 h-4 mr-2" /> Download as PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
