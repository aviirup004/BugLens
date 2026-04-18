import React, { useState } from 'react';

function GithubDeployModal({ isOpen, onClose, onSubmit }) {
  const [url, setUrl] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0c0e11]/80 backdrop-blur-sm p-4">
      <div className="bg-surface-container-high border border-outline-variant/30 rounded-sm w-[450px] shadow-2xl relative glass-panel flex flex-col pt-8 pb-6 px-8">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm" data-icon="close">close</span>
        </button>
        
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-xl" data-icon="cloud_download">cloud_download</span>
          </div>
          <div>
            <h2 className="font-headline font-bold text-lg text-on-surface tracking-wide">Import Source Code</h2>
            <p className="text-[10px] uppercase font-headline tracking-widest text-primary mt-1">GitHub Repository Scan</p>
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-xs font-bold text-on-surface-variant mb-2">Repository URL</label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline-variant text-[16px]" data-icon="link">link</span>
            </div>
            <input 
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://github.com/user/repo" 
              className="w-full bg-surface-container border border-outline-variant/30 rounded-sm text-sm text-on-surface pl-9 pr-4 py-3 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-mono"
              autoFocus
            />
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 rounded-sm text-xs font-headline font-bold tracking-widest text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
          >
            CANCEL
          </button>
          <button 
            onClick={() => {
              if (url.trim()) {
                onSubmit(url);
                setUrl('');
              }
            }}
            className="px-6 py-2 rounded-sm bg-primary text-on-primary text-xs font-headline font-bold tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(129,236,255,0.3)] cursor-pointer"
          >
            FETCH REPOSITORY
          </button>
        </div>
      </div>
    </div>
  );
}

export default GithubDeployModal;
