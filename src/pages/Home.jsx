import React, { useState, useEffect, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

function Home() {
  const [isDark, setIsDark] = useState(true);
  const [inputMode, setInputMode] = useState('upload'); // 'paste' | 'upload'
  const [language, setLanguage] = useState('java');
  const [file, setFile] = useState(null);
  const [code, setCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const onDrop = useCallback(acceptedFiles => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/x-zip-compressed': ['.zip'],
      'text/javascript': ['.js'],
      'text/typescript': ['.ts'],
      'text/x-python': ['.py'],
      'text/x-java-source': ['.java'],
      'text/plain': ['.c', '.cpp', '.cc', '.cxx', '.cs', '.rs', '.go', '.kt']
    },
    maxFiles: 1
  });

  const handleReset = () => {
    setFile(null);
    setCode('');
    setAnalysisResult(null);
    setInputMode('paste');
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    // Simulate backend network latency
    setTimeout(() => {
      setIsAnalyzing(false);
      let resultType = 'python';
      // Detect language from dropdown or basic heuristic
      if (language === 'javascript' || language === 'typescript' || code.includes('req.query') || file?.name.endsWith('.js')) {
        resultType = 'javascript';
      }
      setAnalysisResult({ complete: true, type: resultType });
    }, 2000);
  };

  return (
    <div className="h-screen w-full flex flex-col font-body transition-colors duration-200 bg-slate-50 dark:bg-[#0f111a] text-slate-900 dark:text-slate-200">
      {/* Top Navbar */}
      <header className="flex justify-between items-center px-8 py-4 border-b border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#151822] shrink-0">
        <div>
          <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-1">WORKSPACE</div>
          <h1 className="text-xl font-black tracking-wider uppercase font-headline text-slate-800 dark:text-white">AI CODE ASSISTANT</h1>
        </div>
        <div className="flex items-center gap-4">
          {/* Light / Dark Mode Toggle */}
          <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800/50 px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-700/50">
            <span className="text-xs font-bold w-10 text-right">{isDark ? 'Dark' : 'Light'}</span>
            <button
              onClick={() => setIsDark(!isDark)}
              className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${isDark ? 'bg-blue-600' : 'bg-slate-300'}`}
            >
              <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-[3px] transition-all duration-300 ease-in-out shadow-sm ${isDark ? 'translate-x-[22px]' : 'translate-x-1'}`}></div>
            </button>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
            <span className="material-symbols-outlined text-sm text-slate-500 dark:text-slate-400">person</span>
          </div>
        </div>
      </header>

      {/* Sub Header */}
      <div className="px-8 py-5 border-b border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-[#151822]/50 shrink-0">
        <div className="text-[10px] font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-1">CODE ANALYSIS</div>
        <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Analyze a snippet or upload source files</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Send code to the backend and review returned bugs, fixes, explanations, and test ideas in a single workspace.</p>
      </div>

      {/* Main App Grid */}
      <main className="flex-1 overflow-hidden p-8 gap-8 flex">
        {/* Left Input Panel */}
        <section className="w-[45%] flex flex-col bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-slate-800/60 rounded-xl shadow-sm transition-colors duration-200">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/60 flex justify-between items-center shrink-0">
            <div>
              <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-1">INPUT</div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">Choose how we analyze</h3>
            </div>
            <button
              onClick={handleReset}
              className="text-xs font-bold px-4 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          <div className="p-6 flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
            {/* Input Toggle */}
            <div className="flex bg-slate-100 dark:bg-[#0f111a] p-1.5 rounded-xl border border-slate-200/50 dark:border-transparent shrink-0">
              <button
                onClick={() => setInputMode('paste')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${inputMode === 'paste' ? 'bg-white dark:bg-[#1a1d27] shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Paste code
              </button>
              <button
                onClick={() => setInputMode('upload')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${inputMode === 'upload' ? 'bg-white dark:bg-[#1a1d27] shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
              >
                Upload file
              </button>
            </div>

            {/* Language Selection */}
            <div className="shrink-0">
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">Language</label>
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#0f111a] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-blue-500 dark:focus:border-blue-500 appearance-none text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <option value="java">Java</option>
                  <option value="python">Python</option>
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-slate-400 text-sm">expand_more</span>
                </div>
              </div>
            </div>

            {/* Context Area */}
            {inputMode === 'upload' ? (
              <div
                {...getRootProps()}
                className={`flex-1 min-h-[250px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-3 transition-colors cursor-pointer ${isDragActive
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10'
                    : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-slate-50 dark:bg-[#0f111a]'
                  }`}
              >
                <input {...getInputProps()} />
                <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300">Drop a source file or zip here</h4>
                <p className="text-xs text-slate-500 dark:text-slate-500 text-center max-w-[200px] leading-relaxed">
                  Supported: java, py, js, ts, cpp, cc, cxx, c, cs, go, kt, rs, zip
                </p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col min-h-[250px]">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="flex-1 w-full bg-slate-50 dark:bg-[#0f111a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-sm font-mono outline-none focus:border-blue-500 dark:focus:border-blue-500 resize-none transition-colors custom-scrollbar"
                  placeholder="Paste your source code here..."
                ></textarea>
              </div>
            )}
          </div>

          <div className="px-6 py-4 bg-slate-50 dark:bg-[#151822] border-t border-slate-100 dark:border-slate-800 flex justify-between items-center shrink-0">
            <span className={`text-xs ${file ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-400 dark:text-slate-500'}`}>
              {inputMode === 'upload' ? (file ? `${file.name} (${(file.size / 1024).toFixed(1)} KB)` : 'No file selected yet') : 'Ready to analyze snippet'}
            </span>
            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || (inputMode === 'upload' && !file) || (inputMode === 'paste' && !code)}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm"
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </section>

        {/* Right Output Panel */}
        <section className="flex-1 flex flex-col bg-white dark:bg-[#1a1d27] border border-slate-200 dark:border-slate-800/60 rounded-xl shadow-sm transition-colors duration-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/60 shrink-0">
            <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400 mb-1">OUTPUT</div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Analysis results</h3>
          </div>

          <div className="flex-1 flex flex-col p-6 overflow-hidden relative">
            {!analysisResult && !isAnalyzing && (
              <div className="absolute inset-0 bg-slate-50 dark:bg-[#0f111a] m-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-8 transition-colors">
                <span className="font-bold text-sm text-slate-600 dark:text-slate-300 mb-6 font-headline">Ready for the first request</span>
                <p className="text-xs text-center text-slate-500 dark:text-slate-500 max-w-sm leading-relaxed">
                  Send a snippet or file to see detected bugs, corrected code, text ideas, and complexity notes from your backend.
                </p>
              </div>
            )}
            
            {isAnalyzing && (
              <div className="absolute inset-0 bg-slate-50 dark:bg-[#0f111a] m-6 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center p-8 transition-colors">
                <span className="material-symbols-outlined text-blue-500 animate-spin text-4xl mb-4" data-icon="progress_activity">progress_activity</span>
                <span className="font-bold text-sm text-slate-600 dark:text-slate-300">Scanning for vulnerabilities...</span>
              </div>
            )}

            {analysisResult?.type === 'python' && !isAnalyzing && (
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
                <div className="p-5 mb-5 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-red-500 text-sm" data-icon="bug_report">bug_report</span>
                    <h4 className="font-bold text-sm text-red-700 dark:text-red-400">Critical Vulnerability Detected (SQLi)</h4>
                  </div>
                  <p className="text-xs text-red-600 dark:text-red-300/80 leading-relaxed mb-4">
                    Line 13 contains unsanitized user input passed directly into an execution wrapper. This exposes your entire environment to raw injection flaws.
                  </p>
                  <div className="p-3 bg-red-100/50 dark:bg-black/30 rounded-lg text-xs font-mono text-red-800 dark:text-red-300">
                    query = f"SELECT * FROM users WHERE username = '&#123;username&#125;'"
                  </div>
                </div>

                <div className="p-5 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-green-500 text-sm" data-icon="check_circle">check_circle</span>
                    <h4 className="font-bold text-sm text-green-700 dark:text-green-400">Recommended Fix</h4>
                  </div>
                  <p className="text-xs text-green-600 dark:text-green-300/80 leading-relaxed mb-4">
                    Use parameterized execution queries natively to explicitly isolate and sanitize strings from executable wrappers automatically.
                  </p>
                  <div className="p-3 bg-green-100/50 dark:bg-black/30 rounded-lg text-xs font-mono text-green-800 dark:text-green-300">
                    query = "SELECT * FROM users WHERE username = ?"<br/>
                    cursor.execute(query, (username,))
                  </div>
                </div>
              </div>
            )}

            {analysisResult?.type === 'javascript' && !isAnalyzing && (
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-4">
                <div className="p-5 mb-5 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-red-500 text-sm" data-icon="bug_report">bug_report</span>
                    <h4 className="font-bold text-sm text-red-700 dark:text-red-400">Critical XSS & Eval Injection</h4>
                  </div>
                  <p className="text-xs text-red-600 dark:text-red-300/80 leading-relaxed mb-4">
                    Line 7 contains unsanitized user query data concatenated immediately into the DOM string. Further, Line 15 executes arbitrary user payload utilizing the dangerous `eval()` execution mapping, completely bypassing Node.js containment.
                  </p>
                  <div className="p-3 bg-red-100/50 dark:bg-black/30 rounded-lg text-xs font-mono text-red-800 dark:text-red-300">
                    eval(`startTracking('$&#123;trackingCode&#125;')`);
                  </div>
                </div>

                <div className="p-5 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="material-symbols-outlined text-green-500 text-sm" data-icon="check_circle">check_circle</span>
                    <h4 className="font-bold text-sm text-green-700 dark:text-green-400">Recommended Fix</h4>
                  </div>
                  <p className="text-xs text-green-600 dark:text-green-300/80 leading-relaxed mb-4">
                    Sanitize all untrusted HTML payloads before responding using `DOMPurify`. Remove eval completely in favor of structured event listeners or rigid functional mapping arrays.
                  </p>
                  <div className="p-3 bg-green-100/50 dark:bg-black/30 rounded-lg text-xs font-mono text-green-800 dark:text-green-300">
                    const cleanHtml = DOMPurify.sanitize(userQuery);<br/>
                    // Avoid eval() completely
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
