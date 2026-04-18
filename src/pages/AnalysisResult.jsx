import React from 'react';

function AnalysisResult() {
  return (
    <main className="w-full h-full grid grid-cols-12 overflow-hidden">
      {/* Left Column: Issue List */}
      <section className="col-span-3 bg-surface-container-low border-r border-outline-variant/10 flex flex-col h-full overflow-y-auto w-full">
        <div className="p-4 border-b border-outline-variant/10 flex justify-between items-center shrink-0">
          <h2 className="font-headline font-bold text-sm tracking-widest text-on-surface uppercase">Issue List</h2>
          <span className="bg-surface-container-highest px-2 py-0.5 rounded-sm text-[10px] font-bold text-primary">12 ACTIVE</span>
        </div>

        <div className="mt-4 px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-error text-sm" data-icon="bug_report">bug_report</span>
            <span className="font-headline text-xs font-bold uppercase tracking-tighter text-on-surface-variant">Critical Bugs</span>
          </div>
          <div className="space-y-2">
            <div className="bg-surface-container-high p-3 rounded-sm border-l-2 border-error hover:bg-surface-bright transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-on-surface">SQL Injection</span>
                <span className="text-[9px] text-error font-mono">P0</span>
              </div>
              <p className="text-[11px] text-on-surface-variant leading-tight">Unsanitized input in user_profile.py at line 42.</p>
            </div>
            <div className="bg-surface-container border border-outline-variant/10 p-3 rounded-sm hover:bg-surface-bright transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-on-surface">Buffer Overflow</span>
                <span className="text-[9px] text-error font-mono">P1</span>
              </div>
              <p className="text-[11px] text-on-surface-variant leading-tight">Possible heap overflow in data_stream.cpp.</p>
            </div>
          </div>
        </div>

        <div className="mt-6 px-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-tertiary text-sm" data-icon="account_tree">account_tree</span>
            <span className="font-headline text-xs font-bold uppercase tracking-tighter text-on-surface-variant">Logic Flow</span>
          </div>
          <div className="space-y-2">
            <div className="bg-surface-container border border-outline-variant/10 p-3 rounded-sm hover:bg-surface-bright transition-colors cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-on-surface">Race Condition</span>
                <span className="text-[9px] text-tertiary font-mono">P2</span>
              </div>
              <p className="text-[11px] text-on-surface-variant leading-tight">Async collision detected in wallet_handler.js.</p>
            </div>
          </div>
        </div>

        <div className="mt-6 px-4 pb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-sm" data-icon="palette">palette</span>
            <span className="font-headline text-xs font-bold uppercase tracking-tighter text-on-surface-variant">Linter Warnings</span>
          </div>
          <div className="space-y-2 opacity-60">
            <div className="bg-surface-container border border-outline-variant/10 p-3 rounded-sm">
              <span className="text-xs font-bold text-on-surface">Dead Code Path</span>
              <p className="text-[11px] text-on-surface-variant leading-tight">Unreachable return statement in auth.py.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Center Column: Code Diff Viewer */}
      <section className="col-span-6 bg-surface flex flex-col h-full border-r border-outline-variant/10 w-full overflow-hidden">
        <div className="h-12 border-b border-outline-variant/10 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-primary">user_profile.py</span>
            <span className="text-[10px] text-outline-variant font-mono">/src/core/models/</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-sm text-outline-variant" data-icon="fullscreen">fullscreen</span>
            <span className="material-symbols-outlined text-sm text-outline-variant" data-icon="history_edu">history_edu</span>
          </div>
        </div>
        <div className="flex-1 grid grid-cols-2 overflow-hidden">
          {/* Original Code (Left) */}
          <div className="border-r border-outline-variant/10 bg-surface-container-lowest overflow-y-auto">
            <div className="p-4 font-mono text-[12px] leading-relaxed select-none">
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">38</span><span>def get_user_data(request):</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">39</span><span className="ml-4">user_id = request.GET.get('id')</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">40</span><span className="ml-4">db = get_database_connection()</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">41</span><span className="ml-4">cursor = db.cursor()</span></div>
              <div className="flex gap-4 bg-error/10 border-l-2 border-error whitespace-nowrap">
                <span className="w-8 text-right text-error/50">42</span>
                <span className="ml-4 text-error">query = f"SELECT * FROM users WHERE id = {'{user_id}'}"</span>
              </div>
              <div className="flex gap-4 bg-error/10 border-l-2 border-error "><span className="w-8 text-right text-error/50">43</span><span className="ml-4 text-error">cursor.execute(query)</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">44</span><span className="ml-4">return cursor.fetchone()</span></div>
            </div>
          </div>
          {/* Suggested Patch (Right) */}
          <div className="bg-[#0e1115] overflow-y-auto relative">
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(circle_at_top_right,#81ecff_0%,transparent_70%)]"></div>
            <div className="p-4 font-mono text-[12px] leading-relaxed select-none relative z-10">
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">38</span><span>def get_user_data(request):</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">39</span><span className="ml-4">user_id = request.GET.get('id')</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">40</span><span className="ml-4">db = get_database_connection()</span></div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">41</span><span className="ml-4">cursor = db.cursor()</span></div>
              <div className="flex gap-4 bg-primary/10 border-l-2 border-primary whitespace-nowrap">
                <span className="w-8 text-right text-primary/50">42</span>
                <span className="ml-4 text-primary"># Use parameterized query to prevent injection</span>
              </div>
              <div className="flex gap-4 bg-primary/10 border-l-2 border-primary whitespace-nowrap">
                <span className="w-8 text-right text-primary/50">43</span>
                <span className="ml-4 text-primary">cursor.execute("SELECT * FROM users WHERE id = %s", (user_id,))</span>
              </div>
              <div className="flex gap-4 opacity-30 whitespace-nowrap"><span className="w-8 text-right">44</span><span className="ml-4">return cursor.fetchone()</span></div>
            </div>
          </div>
        </div>
        {/* Thread-Line Detail Panel */}
        <div className="h-[33%] max-h-[350px] border-t border-outline-variant/10 bg-surface-container p-6 relative overflow-y-auto shrink-0 w-full box-border">
            <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-outline-variant/20"></div>
            <div className="pl-8 relative mb-6">
              <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-error ring-4 ring-error/10"></div>
              <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-on-surface mb-2">Vulnerability Analysis</h3>
              <div className="bg-surface-container-highest p-4 rounded-sm border border-outline-variant/10">
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                    The application is vulnerable to <span className="text-error font-bold">SQL Injection</span> because it directly interpolates a user-supplied variable (<code className="bg-surface-container-low px-1 rounded text-primary">user_id</code>) into a SQL query string. 
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-outline-variant uppercase font-bold tracking-tighter">Impact</span>
                        <span className="text-xs text-error">Database Exfiltration</span>
                    </div>
                    <div className="w-[1px] h-6 bg-outline-variant/20"></div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-outline-variant uppercase font-bold tracking-tighter">Certainty</span>
                        <span className="text-xs text-primary">98% Verified</span>
                    </div>
                  </div>
              </div>
            </div>
            <div className="pl-8 relative">
              <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/10"></div>
              <h3 className="font-headline font-bold text-xs uppercase tracking-widest text-on-surface mb-2">AI Recommendation</h3>
              <div className="bg-primary/5 p-4 rounded-sm border border-primary/20">
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Replace string formatting with prepared statements. Most modern DB drivers handle sanitization automatically when values are passed as separate parameters.
                  </p>
              </div>
            </div>
        </div>
      </section>

      {/* Right Column: Resources & Intelligence */}
      <section className="col-span-3 bg-surface-container-low p-6 flex flex-col gap-6 overflow-y-auto w-full">
        <div>
          <h2 className="font-headline font-bold text-sm tracking-widest text-on-surface uppercase mb-4">Learning Engine</h2>
          <div className="grid gap-3">
            <a className="group block bg-surface-container-high p-4 rounded-sm border border-outline-variant/5 hover:border-primary/40 transition-all" href="#">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-tertiary uppercase tracking-widest">Documentation</span>
                <span className="material-symbols-outlined text-xs text-outline-variant group-hover:text-primary" data-icon="open_in_new">open_in_new</span>
              </div>
              <h4 className="text-xs font-bold text-on-surface mb-1">OWASP: SQL Injection Prevention</h4>
              <p className="text-[11px] text-on-surface-variant leading-snug">The definitive guide to preventing injection vulnerabilities across modern frameworks.</p>
            </a>
            <a className="group block bg-surface-container-high p-4 rounded-sm border border-outline-variant/5 hover:border-primary/40 transition-all" href="#">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">External</span>
                <span className="material-symbols-outlined text-xs text-outline-variant group-hover:text-primary" data-icon="open_in_new">open_in_new</span>
              </div>
              <h4 className="text-xs font-bold text-on-surface mb-1">MDN Web Docs: Security</h4>
              <p className="text-[11px] text-on-surface-variant leading-snug">Contextual security guidelines for handling user input in web applications.</p>
            </a>
            <a className="group block bg-surface-container-high p-4 rounded-sm border border-outline-variant/5 hover:border-primary/40 transition-all" href="#">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Internal Wiki</span>
                <span className="material-symbols-outlined text-xs text-outline-variant group-hover:text-primary" data-icon="open_in_new">open_in_new</span>
              </div>
              <h4 className="text-xs font-bold text-on-surface mb-1">Team DB Best Practices</h4>
              <p className="text-[11px] text-on-surface-variant leading-snug">Company-wide standards for database interaction and ORM usage.</p>
            </a>
          </div>
        </div>
        <div className="mt-auto pt-6 border-t border-outline-variant/10">
          <div className="bg-surface-container-highest p-4 rounded-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-sm text-primary" data-icon="bolt">bolt</span>
              </div>
              <div>
                <div className="text-[10px] font-bold text-outline-variant uppercase">Scan Health</div>
                <div className="text-xs font-bold text-on-surface">94% Optimal</div>
              </div>
            </div>
            <div className="w-full bg-surface-container-low h-1 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[94%] shadow-[0_0_8px_rgba(129,236,255,0.4)]"></div>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <button className="w-full py-2 bg-secondary-container text-on-secondary-container rounded-sm font-headline text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-secondary-dim transition-colors">
              Auto-Fix All P0 Issues
            </button>
            <button className="w-full py-2 border border-outline-variant/30 text-on-surface-variant rounded-sm font-headline text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-surface-bright transition-colors">
              Export Report (.JSON)
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AnalysisResult;
