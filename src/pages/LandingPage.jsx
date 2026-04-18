import React from 'react';
import { useNavigate } from 'react-router-dom';

const FadeInBlock = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = React.useState(false);
  const domRef = React.useRef();

  React.useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    
    if (domRef.current) {
      observer.observe(domRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0d1117] text-white font-body selection:bg-blue-500/30">
      <style>{`
        /* Force body and root to allow vertical scrolling globally for this page */
        html, body, #root {
          overflow-y: auto !important;
          overflow-x: hidden !important;
          height: auto !important;
          min-height: 100vh !important;
        }
        
        html { scroll-behavior: smooth; }
        
        .marquee-container {
          display: flex;
          overflow: hidden;
          width: 100vw;
          margin-left: -50vw;
          left: 50%;
          position: relative;
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }

        .marquee-content {
          display: flex;
          animation: scroll 35s linear infinite;
          gap: 1.5rem;
          padding: 0 0.75rem;
          min-width: min-content;
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .glass-card:hover {
          box-shadow: 0 0 25px rgba(59, 130, 246, 0.15);
          border-color: rgba(59, 130, 246, 0.3);
        }

        .dashed-line {
          backgroundImage: linear-gradient(to right, rgba(255,255,255,0.2) 50%, transparent 50%);
          backgroundSize: 10px 2px;
          backgroundRepeat: repeat-x;
        }
      `}</style>

      {/* Top Navbar - Sticky */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto backdrop-blur-md bg-[#0d1117]/80 border-b border-white/5">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0,0)}>
          <span className="font-bold text-xl tracking-tight text-white">BugLens</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">How it Works</a>
          <a href="#live-demo" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Live Preview</a>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.6 5 2 5 2a5.3 5.3 0 0 0-.1 3.8A5.4 5.4 0 0 0 3 9.6c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-5 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-sm font-medium text-white transition-colors"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col lg:flex-row items-center justify-between px-8 pt-16 pb-24 max-w-7xl mx-auto gap-12 relative z-10 block">
        <div className="flex-1 max-w-xl">
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-bold tracking-widest uppercase">
            v2.0 BETA IS HERE
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
            Find Bugs.<br />
            Understand Why.<br />
            Fix Faster.
          </h1>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed max-w-lg">
            The precision AI companion that uses neural networks to identify bug flaws, performance bottlenecks, and security leaks before they affect the system.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 rounded-md bg-blue-600 hover:bg-blue-700 text-sm font-semibold text-white transition-colors"
            >
              Get Started
            </button>
            <button 
              className="px-6 py-3 rounded-md bg-transparent border border-slate-700 hover:bg-slate-800 text-sm font-semibold text-white transition-colors"
            >
              View Docs
            </button>
          </div>
        </div>
        
        {/* Hero Image/Mockup */}
        <div className="flex-1 w-full max-w-xl relative">
          <div className="rounded-xl overflow-hidden shadow-2xl shadow-blue-900/10 glass-card">
            {/* Mac window header */}
            <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2 bg-[#0B0E14]">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 text-center font-mono text-[10px] text-slate-500 pr-10">c:\app\src\main.js</div>
            </div>
            {/* Code Content */}
            <div className="p-6 font-mono text-sm leading-loose relative min-h-[250px] bg-[#0d1117]">
              <div className="text-slate-500">1 &nbsp;&nbsp;<span className="text-pink-400">const</span> <span className="text-blue-300">processData</span> <span className="text-white">=</span> (<span className="text-orange-300">input</span>) <span className="text-pink-400">=&gt;</span> {'{'}</div>
              <div className="text-slate-500">2 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">if</span> (<span className="text-white">!</span>input) <span className="text-pink-400">return</span> <span className="text-orange-300">null</span>;</div>
              <div className="text-slate-500 bg-red-900/20 border-l-2 border-red-500 -ml-6 pl-6">3 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">return</span> data.<span className="text-blue-300">map</span>(item <span className="text-pink-400">=&gt;</span> item.<span className="text-blue-300">id</span>);</div>
              <div className="text-slate-500">4 &nbsp;&nbsp;{'}'}</div>
              <div className="text-slate-500">5</div>
              <div className="text-slate-500">6 &nbsp;&nbsp;<span className="text-blue-300">processData</span>(<span className="text-green-300">[1, 2, 3]</span>);</div>
              
              {/* Tooltip Overlay */}
              <div className="absolute right-4 md:right-8 top-16 border border-slate-700/60 rounded-lg shadow-xl p-4 w-56 md:w-64 z-10 glass-card bg-[#0d1117]/90">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-symbols-outlined text-red-400 text-[16px]">error</span>
                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">TYPE ERROR</span>
                </div>
                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  Variable 'data' is accessed but not defined in this scope. Did you mean 'input'?
                </p>
                <button className="w-full py-2 rounded bg-blue-500/10 text-blue-400 text-xs font-semibold hover:bg-blue-500/20 transition-colors border border-blue-500/30 uppercase tracking-widest font-headline">
                  Auto-Fix Now
                </button>
              </div>
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-600/10 blur-[120px] -z-10 rounded-full" />
        </div>
      </main>

      {/* Complete Language Ticker Marquee */}
      <FadeInBlock delay={100}>
        <section id="languages" className="py-12 border-y border-white/5 bg-white/[0.01]">
          <div className="marquee-container">
            <div className="marquee-content">
              {/* Duplicate list twice for seamless infinite scroll effect */}
              {Array(2).fill(['React', 'Python', 'TypeScript', 'Java', 'Go', 'Rust', 'Kotlin', 'C++', 'C#', 'JavaScript', 'Solana']).flat().map((lang, idx) => (
                <div key={idx} className="px-6 py-2 rounded-full glass-card flex items-center justify-center min-w-[120px]">
                  <span className="font-bold tracking-widest text-slate-300 opacity-80 uppercase text-sm">{lang}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInBlock>

      {/* Features: Precision Diagnostics */}
      <section id="features" className="px-8 py-24 md:py-32 max-w-7xl mx-auto">
        <FadeInBlock>
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-headline tracking-tight">Precision Diagnostics</h2>
            <p className="text-slate-400 max-w-2xl text-lg mx-auto md:mx-0">Engineered for maximum accuracy to filter beyond code anomalies to pinpoint bugs with certainty.</p>
          </div>
        </FadeInBlock>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FadeInBlock delay={0}>
            <div className="glass-card rounded-2xl p-8 transition-all duration-300 group h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[24px]">pest_control</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Bug Detection</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Identifies runtime errors, null refs, syntax infractions, semantic logic, and potential edge cases that typically slip past CI/CD pipelines.
              </p>
            </div>
          </FadeInBlock>
          
          <FadeInBlock delay={150}>
            <div className="glass-card rounded-2xl p-8 transition-all duration-300 group h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[24px]">magic_button</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Auto-Fix Suggestions</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Get corrected patches with a side-by-side diff view. We provide typical fixes along with tests so you can patch fast and deploy with confidence.
              </p>
            </div>
          </FadeInBlock>

          <FadeInBlock delay={300}>
            <div className="glass-card rounded-2xl p-8 transition-all duration-300 group h-full flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center mb-6 text-amber-400 border border-amber-500/20 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[24px]">menu_book</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Fix + Learn</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Understand the root cause. External resources and documentation are linked to each issue to prevent patch recurrences.
              </p>
            </div>
          </FadeInBlock>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="px-8 py-24 md:py-32 bg-white/[0.02] border-y border-white/5">
        <FadeInBlock>
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-24 font-headline tracking-tight">Three Steps to Production Ready</h2>
            
            <div className="flex flex-col md:flex-row items-center justify-between relative gap-12 md:gap-0">
              {/* Connecting line hidden on mobile */}
              <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-[2px] z-0" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.2) 50%, transparent 50%)', backgroundSize: '16px 2px', backgroundRepeat: 'repeat-x' }} />
              
              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center flex-1">
                <div className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-blue-400 mb-6 group hover:border-blue-500/50 transition-colors">
                  <span className="material-symbols-outlined text-[24px]">cloud_upload</span>
                </div>
                <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Step 1</div>
                <h3 className="text-lg font-bold text-white mb-3">Paste or Upload</h3>
                <p className="text-slate-400 text-sm max-w-[220px] mx-auto leading-relaxed">
                  Drop a file, upload a zip, or paste a snippet.
                </p>
              </div>
              
              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center flex-1">
                 <div className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-emerald-400 mb-6 group hover:border-emerald-500/50 transition-colors">
                  <span className="material-symbols-outlined text-[24px]">memory</span>
                </div>
                <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">Step 2</div>
                <h3 className="text-lg font-bold text-white mb-3">AI Analyzes</h3>
                <p className="text-slate-400 text-sm max-w-[220px] mx-auto leading-relaxed">
                  Detects bugs, style issues, and complex logic errors.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center flex-1">
                <div className="w-14 h-14 rounded-full glass-card flex items-center justify-center text-amber-400 mb-6 group hover:border-amber-500/50 transition-colors">
                  <span className="material-symbols-outlined text-[24px]">auto_fix_high</span>
                </div>
                <div className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">Step 3</div>
                <h3 className="text-lg font-bold text-white mb-3">Review & Fix</h3>
                <p className="text-slate-400 text-sm max-w-[220px] mx-auto leading-relaxed">
                  Get patches, code explanations, and learning links.
                </p>
              </div>
            </div>
          </div>
        </FadeInBlock>
      </section>

      {/* Live Demo / Code Preview */}
      <section id="live-demo" className="px-8 py-24 md:py-32 max-w-6xl mx-auto">
        <FadeInBlock>
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-headline tracking-tight">Experience Real-Time Patching</h2>
            <p className="text-slate-400 max-w-2xl text-lg mx-auto">Compare side-by-side solutions generated by our multi-model AI pipeline.</p>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden shadow-2xl relative">
            <div className="h-12 border-b border-white/5 flex items-center px-4 bg-white/[0.01]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 text-xs font-bold">
                <span className="material-symbols-outlined text-[14px]">bolt</span>
                AI FIXED
              </div>
            </div>

            <div className="flex flex-col md:flex-row h-full">
              {/* Left Side: Buggy */}
              <div className="flex-1 border-b md:border-b-0 md:border-r border-white/5 p-6 bg-[#0B0E14] font-mono text-sm leading-loose relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 rounded text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">error</span> Current
                </div>
                
                <div className="text-slate-500 mt-8">1 &nbsp;&nbsp;<span className="text-purple-400">export function</span> <span className="text-blue-300">calculateTotal</span>(<span className="text-orange-300">items</span>) {'{'}</div>
                <div className="text-slate-500">2 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">let</span> total <span className="text-white">=</span> <span className="text-green-300">0</span>;</div>
                <div className="text-slate-500 bg-red-900/20 border-l-2 border-red-500 -ml-6 pl-6">3 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">for</span> (<span className="text-purple-400">let</span> i <span className="text-white">=</span> <span className="text-green-300">0</span>; i <span className="text-white">&lt;=</span> items.<span className="text-blue-300">length</span>; i<span className="text-white">++</span>) {'{'}</div>
                <div className="text-slate-500 bg-red-900/20 border-l-2 border-red-500 -ml-6 pl-6">4 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;total <span className="text-white">+=</span> items[i].<span className="text-blue-300">price</span>;</div>
                <div className="text-slate-500">5 &nbsp;&nbsp;&nbsp;&nbsp;{'}'}</div>
                <div className="text-slate-500">6 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> total;</div>
                <div className="text-slate-500">7 &nbsp;&nbsp;{'}'}</div>
              </div>

              {/* Right Side: Corrected */}
              <div className="flex-1 p-6 bg-[#0d1117] font-mono text-sm leading-loose relative overflow-hidden">
                 <div className="absolute top-4 right-4 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span> Solved
                </div>

                <div className="text-slate-500 mt-8">1 &nbsp;&nbsp;<span className="text-purple-400">export function</span> <span className="text-blue-300">calculateTotal</span>(<span className="text-orange-300">items</span>) {'{'}</div>
                <div className="text-slate-500">2 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">let</span> total <span className="text-white">=</span> <span className="text-green-300">0</span>;</div>
                <div className="text-slate-500 bg-emerald-900/20 border-l-2 border-emerald-500 -ml-6 pl-6">3 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">for</span> (<span className="text-purple-400">let</span> i <span className="text-white">=</span> <span className="text-green-300">0</span>; i <span className="text-white">&lt;</span> items.<span className="text-blue-300">length</span>; i<span className="text-white">++</span>) {'{'}</div>
                <div className="text-slate-500 bg-emerald-900/20 border-l-2 border-emerald-500 -ml-6 pl-6">4 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">if</span> (items[i] <span className="text-white">&amp;&amp;</span> items[i].price) {'{'}</div>
                <div className="text-slate-500 bg-emerald-900/20 border-l-2 border-emerald-500 -ml-6 pl-6">5 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;total <span className="text-white">+=</span> items[i].<span className="text-blue-300">price</span>;</div>
                <div className="text-slate-500 bg-emerald-900/20 border-l-2 border-emerald-500 -ml-6 pl-6">6 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{'}'}</div>
                <div className="text-slate-500">7 &nbsp;&nbsp;&nbsp;&nbsp;{'}'}</div>
                <div className="text-slate-500">8 &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">return</span> total;</div>
                <div className="text-slate-500">9 &nbsp;&nbsp;{'}'}</div>
              </div>
            </div>
          </div>
        </FadeInBlock>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-24 md:py-32 max-w-5xl mx-auto">
        <FadeInBlock>
          <div className="glass-card rounded-3xl overflow-hidden text-center p-12 md:p-20 relative">
            <div className="absolute inset-0 bg-blue-500/10 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.3)_0%,transparent_70%)] pointer-events-none" />
            <h2 className="relative z-10 text-3xl lg:text-5xl font-bold mb-6 text-white font-headline tracking-tight">Ready to write cleaner code?</h2>
            <p className="relative z-10 text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed text-lg">
              BugLens analyzes your code and gives you actionable fixes instantly. Join our community of developers today.
            </p>
            <button 
               onClick={() => navigate('/dashboard')}
               className="relative z-10 px-8 py-4 rounded-md bg-blue-600 hover:bg-blue-500 text-sm font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(37,99,235,0.5)] flex items-center gap-2 mx-auto"
            >
              Launch the Workspace
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </FadeInBlock>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#0a0d12] pt-20 pb-10 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-1">
            <div className="font-bold text-2xl tracking-tight text-white mb-4">BugLens</div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              The AI code analysis tool that catches bugs before they ship to production.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                 <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.6 5 2 5 2a5.3 5.3 0 0 0-.1 3.8A5.4 5.4 0 0 0 3 9.6c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="text-white font-bold text-sm mb-6">Features</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Bug Detection</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Auto-Fix Output</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Multi-Language</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">IDE Integrations</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-1">
            <h4 className="text-white font-bold text-sm mb-6">Resources</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Documentation</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">API Reference</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Community</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">Blog</a></li>
            </ul>
          </div>

          <div className="md:col-span-1">
             <h4 className="text-white font-bold text-sm mb-6">Built By</h4>
             <p className="text-slate-400 text-sm leading-relaxed mb-4">
               Sanket Pramanik, Avirup Das, Aditya Patel, Sribidya Sengupta, Soumili Mitra
             </p>
             <p className="text-slate-500 text-xs font-bold tracking-widest uppercase">
               TMSL CSE 2026
             </p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5">
          <p className="text-slate-600 text-xs font-medium text-center">© 2026 BugLens. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
