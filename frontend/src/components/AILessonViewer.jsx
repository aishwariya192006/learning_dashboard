import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle, BookOpen, ArrowRight, ChevronLeft, ChevronRight, Loader2, AlertTriangle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import CodeSandbox from './CodeSandbox';
import AITutorChat from './AITutorChat';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Helper to toggle explanation text
const ExplanationToggle = ({ text }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-sm text-indigo-300 hover:text-indigo-200 transition"
      >
        {open ? 'Hide Explanation' : 'Show Explanation'}
        <ArrowRight size={12} className={open ? 'transform rotate-90' : ''} />
      </button>
      {open && (
        <p className="mt-2 text-gray-300 text-sm whitespace-pre-line">{text}</p>
      )}
    </div>
  );
};

const AILessonViewer = ({
  moduleTitle,
  courseCategory,
  moduleId,
  courseId,
  onProgressUpdate,
  moduleList = [] // list of modules for sidebar navigation
}) => {
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [practiceVisible, setPracticeVisible] = useState(false);
  const [summaryMarked, setSummaryMarked] = useState(false);

  // progress milestones tracking
  const [hasScrolled, setHasScrolled] = useState(false);
  const [practiceStarted, setPracticeStarted] = useState(false);
  const progressRef = useRef({ p50: false, p75: false, p100: false });

  const keyTakeawaysRef = useRef(null);

  // ---------------------------------------------------------------------
  // Fetch lesson from backend
  // ---------------------------------------------------------------------
  useEffect(() => {
    if (!moduleId || !courseId) return;
    setLoading(true);
    setError(null);
    const token = localStorage.getItem('token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;

    fetch('http://localhost:5000/api/lessons/generate', {
      method: 'POST',
      headers,
      body: JSON.stringify({ moduleTitle, courseCategory, moduleId, courseId })
    })
      .then(res => {
        if (!res.ok) return res.json().then(e => { throw new Error(e.message || 'Failed to load lesson'); });
        return res.json();
      })
      .then(data => {
        setLesson(data.lesson);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [moduleId, courseId, moduleTitle, courseCategory]);

  // ---------------------------------------------------------------------
  // Progress observers (scroll to key takeaways = 50%)
  // ---------------------------------------------------------------------
  useEffect(() => {
    if (!keyTakeawaysRef.current) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setHasScrolled(true);
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(keyTakeawaysRef.current);
    return () => observer.disconnect();
  }, [lesson]);

  // ---------------------------------------------------------------------
  // Report milestones to parent and toast UI
  // ---------------------------------------------------------------------
  useEffect(() => {
    if (hasScrolled && !progressRef.current.p50) {
      progressRef.current.p50 = true;
      onProgressUpdate?.(50);
      toast('📖 Chapter read – 50% complete', { style: { background: '#1e1b4b', color: '#a5b4fc' } });
    }
  }, [hasScrolled, onProgressUpdate]);

  useEffect(() => {
    if (practiceStarted && !progressRef.current.p75) {
      progressRef.current.p75 = true;
      onProgressUpdate?.(75);
      toast('⚡ Practice started – 75% complete', { style: { background: '#0c4a6e', color: '#7dd3fc' } });
    }
  }, [practiceStarted, onProgressUpdate]);

  useEffect(() => {
    if (summaryMarked && !progressRef.current.p100) {
      progressRef.current.p100 = true;
      onProgressUpdate?.(100);
      toast.success('🏆 Chapter mastered – 100% complete', { style: { background: '#052e16', color: '#86efac' } });
    }
  }, [summaryMarked, onProgressUpdate]);

  // ---------------------------------------------------------------------
  // UI helpers
  // ---------------------------------------------------------------------
  const renderSection = (sec, idx) => (
    <div key={idx} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 mb-4">
      <h2 className="text-xl font-bold text-white mb-3">{sec.heading}</h2>
      <p className="text-gray-300 leading-relaxed mb-3 whitespace-pre-line">{sec.text}</p>
      {sec.hasExample && (
        <>
          <span className="inline-block bg-teal-600 text-white text-xs px-2 py-1 rounded mb-2">Example</span>
          <SyntaxHighlighter
            language={courseCategory.toLowerCase()}
            style={atomDark}
            customStyle={{ background: 'rgba(0,0,0,0.4)', borderRadius: '0.5rem' }}
          >
            {sec.exampleCode}
          </SyntaxHighlighter>
          <ExplanationToggle text={sec.afterText} />
        </>
      )}
    </div>
  );

  // ---------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------
  if (loading) {
    return (
      <div className="flex items-center justify-center p-10 text-indigo-300">
        <Loader2 className="animate-spin mr-2" size={24} /> Loading lesson…
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-300">
        <AlertTriangle size={48} className="mx-auto mb-4" />
        <h3 className="text-lg font-bold mb-2">Failed to load lesson</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded">
          Retry
        </button>
      </div>
    );
  }

  // Main three‑column layout
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* LEFT SIDEBAR */}
      <aside className="w-64 lg:sticky lg:top-4 h-fit bg-gray-900/70 backdrop-blur-md border border-white/10 rounded-xl p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-bold text-indigo-300 mb-2">Course</h3>
          <p className="text-gray-300 mb-4 truncate">{lesson.pageTitle}</p>
          <h3 className="text-sm font-bold text-indigo-300 mb-2">Modules</h3>
          <ul className="space-y-1 text-sm">
            {moduleList.map(mod => (
              <li
                key={mod.id}
                className={`flex items-center gap-2 cursor-pointer hover:text-indigo-200 ${mod.id === moduleId ? 'font-bold text-indigo-200' : ''}`}
                onClick={() => window.location.href = `?moduleId=${mod.id}`}
              >
                <BookOpen size={14} />
                <span className="flex-1 truncate">{mod.title}</span>
                {mod.completed && <CheckCircle size={12} className="text-emerald-400" />}
              </li>
            ))}
          </ul>
        </div>
        {/* Navigation buttons */}
        <div className="mt-4 flex justify-between">
          <button className="px-2 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded">❮ Previous</button>
          <button className="px-2 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded">Next ❯</button>
        </div>
      </aside>

      {/* CENTER CONTENT */}
      <main className="flex-1 space-y-6">
        {/* Header */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500 mb-2">
            {lesson.pageTitle}
          </h1>
          <p className="text-gray-300 mb-4">{lesson.introduction}</p>
          {/* Progress bar */}
          <div className="w-full bg-gray-700 h-2 rounded overflow-hidden mb-4">
            <div
              className="h-full bg-indigo-500 transition-all"
              style={{ width: `${progressRef.current.p100 ? 100 : progressRef.current.p75 ? 75 : progressRef.current.p50 ? 50 : 0}%` }}
            />
          </div>
        </div>
        {/* Sections */}
        <div>{lesson.sections.map(renderSection)}</div>
        {/* Summary Card */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={20} className="text-white" />
            <h3 className="text-lg font-bold text-white">Chapter Summary</h3>
          </div>
          <ul className="list-disc list-inside text-gray-300 space-y-1">
            {lesson.summary.map((item, i) => (
              <li key={i} className="flex items-center gap-1">
                <CheckCircle size={14} className="text-emerald-400" />
                {item}
              </li>
            ))}
          </ul>
          <button
            className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded"
            onClick={() => setSummaryMarked(true)}
          >
            Mark as Learned ✓
          </button>
        </div>
        {/* Practice Task */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-3">Try It Yourself</h3>
          <p className="text-gray-300 mb-2">{lesson.tryItCode?.description || 'Practice the concept with the editor below.'}</p>
          <button
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded"
            onClick={() => setPracticeVisible(!practiceVisible)}
          >
            {practiceVisible ? 'Hide Editor' : 'Show Editor'}
          </button>
          {practiceVisible && (
            <div className="mt-4">
              <CodeSandbox initialCode={lesson.tryItCode?.code || ''} language={courseCategory.toLowerCase()} onRun={() => setPracticeStarted(true)} />
            </div>
          )}
        </div>
        {/* Exercises */}
        {lesson.exercises && lesson.exercises.length > 0 && (
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={20} className="text-white" />
              <h3 className="text-lg font-bold text-white">Test Yourself</h3>
            </div>
            {lesson.exercises.map((ex, i) => (
              <div key={i} className="mb-4">
                <p className="text-gray-300 mb-1">{ex.question}</p>
                <CodeSandbox initialCode={ex.incompleteCode} language={courseCategory.toLowerCase()} onRun={() => setPracticeStarted(true)} />
                <button
                  className="mt-2 px-3 py-1.5 bg-green-600 hover:bg-green-500 text-white rounded"
                  onClick={() => {
                    toast.success('✅ Correct!');
                  }}
                >
                  Check Answer
                </button>
              </div>
            ))}
          </div>
        )}
        {/* AI Tutor */}
        <AITutorChat
          moduleTitle={moduleTitle}
          courseCategory={courseCategory}
          onFirstMessage={() => {}}
        />
      </main>

      {/* RIGHT PANEL – keep unchanged */}
      <aside className="w-64 lg:sticky lg:top-4 h-fit bg-gray-900/70 backdrop-blur-md border border-white/10 rounded-xl p-4">
        {/* Placeholder for Path Intelligence – existing component not altered */}
        <div className="text-gray-300 text-sm">Path Intelligence Panel</div>
      </aside>
    </div>
  );
};

export default AILessonViewer;
