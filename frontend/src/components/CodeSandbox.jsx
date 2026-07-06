import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Terminal, Code2, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const CodeSandbox = ({ initialCode = '', moduleTitle = '', onRun }) => {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const iframeRef = useRef(null);

  // Keep code in sync when initialCode changes (new lesson loaded)
  useEffect(() => {
    setCode(initialCode);
    setLogs([]);
    setHasRun(false);
  }, [initialCode]);

  // Listen for postMessage events from sandboxed iframe
  useEffect(() => {
    const handler = (event) => {
      if (!event.data || typeof event.data !== 'object') return;
      const { type, message } = event.data;
      if (type === 'console.log') {
        setLogs(prev => [...prev, { type: 'log', text: message }]);
      } else if (type === 'console.error') {
        setLogs(prev => [...prev, { type: 'error', text: message }]);
      } else if (type === 'console.warn') {
        setLogs(prev => [...prev, { type: 'warn', text: message }]);
      } else if (type === 'runtime.error') {
        setLogs(prev => [...prev, { type: 'error', text: `Runtime Error: ${message}` }]);
        setIsRunning(false);
      } else if (type === 'execution.done') {
        setIsRunning(false);
        if (!hasRun) {
          setHasRun(true);
          if (onRun) onRun();
        }
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [hasRun, onRun]);

  const handleRun = () => {
    setLogs([]);
    setIsRunning(true);
    setRunKey(k => k + 1);
  };

  const handleReset = () => {
    setCode(initialCode);
    setLogs([]);
    setHasRun(false);
  };

  // Build the sandboxed document with intercepted console
  const sandboxDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { background: #0b0f19; color: #e2e8f0; font-family: monospace; font-size: 13px; padding: 8px; margin: 0; }
  </style>
  <script>
    (function() {
      function send(type, args) {
        const formatted = Array.from(args).map(a =>
          typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)
        ).join(' ');
        window.parent.postMessage({ type, message: formatted }, '*');
      }
      window.console = {
        log:   (...a) => send('console.log', a),
        error: (...a) => send('console.error', a),
        warn:  (...a) => send('console.warn', a),
        info:  (...a) => send('console.log', a),
      };
      window.onerror = (msg) => {
        window.parent.postMessage({ type: 'runtime.error', message: msg }, '*');
      };
      window.addEventListener('unhandledrejection', (e) => {
        window.parent.postMessage({ type: 'runtime.error', message: String(e.reason) }, '*');
      });
    })();
  </script>
</head>
<body>
  <div id="root"></div>
  <script>
    (async function() {
      try {
        ${code}
        window.parent.postMessage({ type: 'execution.done' }, '*');
      } catch(e) {
        window.parent.postMessage({ type: 'runtime.error', message: e.message }, '*');
      }
    })();
  </script>
</body>
</html>`;

  return (
    <div className="w-full rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-md overflow-hidden">

      {/* Header */}
      <div className="px-6 py-3.5 bg-white/5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
            <Code2 size={14} className="text-sky-400" />
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-sky-300">
            Live Code Sandbox
          </span>
          {hasRun && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
              <CheckCircle2 size={10} /> Verified +25%
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white text-xs font-bold transition-all"
          >
            <RotateCcw size={12} /> Reset
          </button>
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-sky-500/20"
          >
            {isRunning
              ? <><Loader2 size={12} className="animate-spin" /> Running...</>
              : <><Play size={12} fill="currentColor" /> Run Code</>
            }
          </button>
        </div>
      </div>

      {/* Editor + Output split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 h-72">

        {/* Monaco Editor */}
        <div className="border-b lg:border-b-0 lg:border-r border-white/10 h-full">
          <Editor
            height="100%"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={val => setCode(val || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              fontFamily: '"Fira Code", "Cascadia Code", monospace',
              lineHeight: 20,
              padding: { top: 12, bottom: 12 },
              scrollbar: { verticalScrollbarSize: 4, horizontalScrollbarSize: 4 },
              overviewRulerLanes: 0,
              renderLineHighlight: 'gutter',
              cursorBlinking: 'smooth',
              smoothScrolling: true,
              wordWrap: 'on',
            }}
          />
        </div>

        {/* Console output */}
        <div className="flex flex-col h-full">
          <div className="px-4 py-2 bg-slate-950 border-b border-white/10 flex items-center gap-2">
            <Terminal size={12} className="text-slate-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Console Output</span>
          </div>
          <div className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1.5 bg-[#0b0f19]">
            <AnimatePresence>
              {logs.length === 0 ? (
                <p className="text-slate-600 italic">
                  {isRunning ? 'Executing...' : 'Output will appear here. Add console.log() statements.'}
                </p>
              ) : (
                logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex items-start gap-2 px-2 py-1.5 rounded-lg ${
                      log.type === 'error'
                        ? 'bg-red-500/10 border border-red-500/20 text-red-300'
                        : log.type === 'warn'
                        ? 'bg-amber-500/10 border border-amber-500/20 text-amber-300'
                        : 'bg-white/5 border border-white/5 text-cyan-200'
                    }`}
                  >
                    {log.type === 'error' && <AlertCircle size={12} className="shrink-0 mt-0.5" />}
                    <span className="break-all whitespace-pre-wrap">{log.text}</span>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Hidden sandbox iframe */}
      {isRunning && (
        <iframe
          key={runKey}
          sandbox="allow-scripts"
          srcDoc={sandboxDoc}
          style={{ display: 'none' }}
          title="code-sandbox"
          ref={iframeRef}
        />
      )}
    </div>
  );
};

export default CodeSandbox;
