import React, { useState, useEffect } from 'react';
import ExecutionLog from './ExecutionLog';

function ResultDisplay({ file, scanEvent }) {
  const [logs, setLogs] = useState([
    { status: 'initialized', title: 'Scanner Initialized', message: 'Waiting for code input to initiate deep heuristic scan. System latency: 12ms.', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
  ]);

  useEffect(() => {
    if (file) {
      setLogs(prev => {
        // Strip out any previous awaiting state
        const safeLogs = prev.filter(l => l.status !== 'awaiting');
        return [
          ...safeLogs,
          { status: 'processing', title: 'Processing Payload', message: `Manifest detected: ${file.name}. Reading payload layout...`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
        ];
      });

      // Simulate analysis steps based on file upload
      const timer1 = setTimeout(() => {
        setLogs(prev => [
          ...prev,
          { status: 'processing', title: 'Static Analysis', message: 'Executing static analysis sweeps...', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
        ]);
      }, 1000);

      const timer2 = setTimeout(() => {
        setLogs(prev => [
          ...prev,
          { status: 'processing', title: 'AST Parsing', message: 'Constructing Abstract Syntax Tree and traversing node bindings...', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
        ]);
      }, 2500);

      const timer3 = setTimeout(() => {
        setLogs(prev => [
          ...prev,
          { status: 'awaiting', title: 'Awaiting External Sandbox', message: '', timestamp: '' }
        ]);
      }, 3500);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [file]);

  useEffect(() => {
    if (scanEvent && scanEvent.type === 'github') {
      setLogs(prev => {
        const safeLogs = prev.filter(l => l.status !== 'awaiting');
        return [
          ...safeLogs,
          { status: 'processing', title: 'Connecting Remote', message: `Fetching repository structure from ${scanEvent.url}...`, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
        ];
      });

      const timer1 = setTimeout(() => {
        setLogs(prev => [
          ...prev,
          { status: 'processing', title: 'Cloning Repository', message: 'Downloading source files layout and building dependency tree map...', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
        ]);
      }, 1500);

      const timer2 = setTimeout(() => {
        setLogs(prev => [
          ...prev,
          { status: 'awaiting', title: 'Awaiting Sandboxing', message: '', timestamp: '' }
        ]);
      }, 3000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [scanEvent]);

  return (
    <>
      <ExecutionLog logs={logs} />

      <div className="grid grid-cols-2 gap-3 shrink-0">
        <div className="bg-surface-container-highest p-4 rounded-sm border-l-2 border-primary">
          <div className="text-[9px] font-headline text-on-surface-variant tracking-widest uppercase">CPU Load</div>
          <div className="text-xl font-headline font-black text-on-surface mt-1">14.2%</div>
        </div>
        <div className="bg-surface-container-highest p-4 rounded-sm border-l-2 border-secondary">
          <div className="text-[9px] font-headline text-on-surface-variant tracking-widest uppercase">Mem Usage</div>
          <div className="text-xl font-headline font-black text-on-surface mt-1">0.8 GB</div>
        </div>
      </div>
    </>
  );
}

export default ResultDisplay;
