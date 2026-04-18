import React, { useEffect, useRef } from 'react';

function ExecutionLog({ logs = [] }) {
  const containerRef = useRef(null);

  // Auto-scroll to bottom on new log
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing': return 'bg-tertiary ring-tertiary/10 text-tertiary';
      case 'error': return 'bg-error ring-error/10 text-error';
      case 'awaiting': return 'bg-outline-variant text-on-surface-variant';
      case 'initialized': 
      default: return 'bg-primary ring-primary/10 text-primary';
    }
  };

  return (
    <div className="flex-1 bg-surface-container-high rounded-sm p-6 relative flex flex-col min-h-[200px] h-[300px]">
      <h4 className="font-headline text-[11px] text-primary tracking-[0.2em] uppercase mb-6 shrink-0">Execution Log</h4>
      
      <div 
        ref={containerRef}
        className="relative pl-6 flex-1 overflow-y-auto custom-scrollbar pr-4 pb-2" 
      >
        {/* Timeline Line */}
        <div className="absolute left-[3px] top-2 bottom-4 w-[1px] bg-outline-variant opacity-20 z-0"></div>
        
        <div className="space-y-6">
          {logs.map((log, index) => {
            const colors = getStatusColor(log.status);

            return (
              <div key={index} className={`relative z-10 ${log.status === 'awaiting' ? 'opacity-40' : ''}`}>
                <div className={`absolute -left-[27px] top-1 w-2 h-2 rounded-full ${colors.split(' ')[0]} ${log.status !== 'awaiting' ? `ring-4 ${colors.split(' ')[1]}` : ''}`}></div>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-headline ${log.status === 'processing' ? 'text-tertiary' : 'text-on-surface-variant'} uppercase tracking-widest`}>
                      {log.title}
                    </span>
                    {log.timestamp && <span className="text-[9px] font-mono text-outline-variant">{log.timestamp}</span>}
                  </div>
                  {log.status === 'awaiting' ? (
                    <div className="h-1.5 w-[60%] bg-surface-container-highest rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-outline-variant w-1/3 animate-pulse"></div>
                    </div>
                  ) : (
                    <p className="text-xs text-on-surface/80 leading-relaxed pr-2">{log.message}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ExecutionLog;
