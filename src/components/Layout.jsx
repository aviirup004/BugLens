import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import GithubDeployModal from './GithubDeployModal';

function Layout() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scanEvent, setScanEvent] = useState(null);

  const handleGithubSubmit = (url) => {
    setScanEvent({ type: 'github', url, timestamp: Date.now() });
    setIsModalOpen(false);
  };

  const getNavClass = ({ isActive }) => 
    `w-full flex justify-center py-3 transition-all duration-150 ease-in-out border-l-2 ${
      isActive 
        ? 'border-[#81ecff] bg-[#1d2024] text-[#81ecff]' 
        : 'border-transparent text-slate-500 hover:text-[#81ecff] hover:bg-[#111417]'
    }`;

  const getSettingsNavClass = ({ isActive }) => 
    `w-full flex justify-center py-3 transition-all duration-150 ease-in-out mt-auto border-l-2 ${
      isActive 
        ? 'border-[#81ecff] bg-[#1d2024] text-[#81ecff]' 
        : 'border-transparent text-slate-500 hover:text-[#81ecff] hover:bg-[#111417]'
    }`;

  return (
    <div className="flex bg-surface min-h-screen">
      <nav className="fixed left-0 top-0 h-screen w-20 bg-[#0c0e11] flex flex-col items-center py-6 gap-8 border-r border-outline-variant/10 z-50">
        <div className="mb-4">
          <span className="text-[#81ecff] font-bold text-lg tracking-widest font-headline cursor-pointer">K</span>
        </div>
        <div className="flex flex-col gap-6 w-full items-center">
          <NavLink to="/dashboard" className={getNavClass}>
            <span className="material-symbols-outlined" data-icon="terminal">terminal</span>
          </NavLink>
          <NavLink to="/history" className={getNavClass}>
            <span className="material-symbols-outlined" data-icon="history">history</span>
          </NavLink>
          <NavLink to="/docs" className={getNavClass}>
            <span className="material-symbols-outlined" data-icon="description">description</span>
          </NavLink>
          <NavLink to="/settings" className={getSettingsNavClass}>
            <span className="material-symbols-outlined" data-icon="settings">settings</span>
          </NavLink>
        </div>
        <div className="mt-auto">
          <div className="w-8 h-8 rounded-sm bg-surface-container-highest overflow-hidden border border-outline-variant/20">
            <img alt="User profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpDeJZLxUjeC12WqcupBeDzLOqMVNL8j0l-gEU7c2cfdq1zcKdqNPM3yLWFHaQvSkr52x1w8aj-0EaeEhi9porn3ZUDktmbjC2zIbYIULxqv-nU9t5PW8ebWOnU2tCq7JXTV2UykDQXgy5f75Dq7clntQ3pfE7gTAbdDaKyOC-CzB5KYKIxx34eS3bs4LdG5USXjE8otMC9exmRNznkhuFta6B_bZWs5bDAM23N92HiNOB7kFgUsCeVSYzYA4x-eYw94n8OQC4v6s" />
          </div>
        </div>
      </nav>

      <header className="fixed top-0 right-0 w-[calc(100%-5rem)] h-14 bg-[#0c0e11]/70 backdrop-blur-xl flex items-center justify-between px-6 ml-20 border-b border-[#46484b]/20 z-40">
        <div className="flex items-center gap-8">
          <span className="font-black text-[#81ecff] font-headline tracking-wider uppercase">Kinetic Terminal</span>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline text-sm" data-icon="search">search</span>
            </div>
            <input className="bg-surface-container-high border-none rounded-sm text-xs font-headline tracking-widest pl-10 pr-4 py-1.5 w-64 focus:ring-1 focus:ring-primary/50 text-on-surface" placeholder="SEARCH REPOSITORY..." type="text" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button className="p-2 text-[#f9f9fd] hover:bg-[#292c31] rounded-sm transition-all cursor-pointer active:scale-95">
              <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
            </button>
            <button className="p-2 text-[#f9f9fd] hover:bg-[#292c31] rounded-sm transition-all cursor-pointer active:scale-95">
              <span className="material-symbols-outlined" data-icon="help_outline">help_outline</span>
            </button>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-primary text-on-primary px-4 py-1.5 rounded-sm font-headline font-bold text-xs tracking-widest hover:brightness-110 active:scale-95 transition-all cursor-pointer"
          >
            DEPLOY SCAN
          </button>
        </div>
      </header>

      {/* Main Outlet */}
      <div className="ml-20 mt-14 w-[calc(100%-5rem)] h-[calc(100vh-3.5rem)] overflow-hidden">
        <Outlet context={{ scanEvent }} />
      </div>

      <GithubDeployModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleGithubSubmit} 
      />
    </div>
  );
}

export default Layout;
