import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

function CodeEditor() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      await api.analyzeCode("dummy_code_payload");
      navigate('/results');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-surface-container-low rounded-sm relative group overflow-hidden border border-outline-variant/10">
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-surface-container flex flex-col items-center pt-4 text-outline-variant text-[10px] font-mono select-none">
        <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span>
        <span>12</span><span>13</span><span>14</span><span>15</span>
      </div>
      <textarea 
        className="w-full h-full bg-transparent border-none focus:ring-0 text-primary-fixed-dim font-mono text-sm pl-16 pt-4 resize-none leading-relaxed overflow-y-auto" 
        placeholder="// PASTE YOUR CODE SNIPPET HERE TO BEGIN ANALYZING..." 
        spellCheck={false} 
        defaultValue={`/**\n * Kinetic Scanner - Prototype Analysis\n * @security Critical\n */\n\nasync function initializeSecurityBuffer(payload) {\n    const sessionToken = await auth.generate(payload.id);\n    \n    // Check for buffer overflow vulnerabilities\n    if (payload.length > MAX_PAYLOAD_SIZE) {\n        throw new Error("Payload exceeds Kinetic security thresholds");\n    }\n\n    return await db.commit({\n        status: 'scanning',\n        timestamp: Date.now(),\n        integrity: true\n    });\n}`} 
      />
      <div className="absolute bottom-6 right-6">
        <button 
          onClick={handleAnalyze} 
          disabled={loading}
          className="bg-primary text-on-primary shadow-[0_0_20px_rgba(129,236,255,0.3)] px-6 py-3 rounded-sm font-headline font-black text-sm tracking-widest flex items-center gap-3 group transition-all hover:scale-105 active:scale-95 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
        >
          <span className="material-symbols-outlined" data-icon={loading ? "hourglass_empty" : "bolt"}>
            {loading ? "hourglass_empty" : "bolt"}
          </span>
          {loading ? "ANALYZING..." : "ANALYZE CODE"}
        </button>
      </div>
    </div>
  );
}

export default CodeEditor;
