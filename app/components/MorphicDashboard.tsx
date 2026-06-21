'use client';

import React, { useState, useEffect, useRef } from 'react';
import { MorphicContainer } from './MorphicContainer';
import { CyberParticleGrid } from './CyberParticleGrid';

export function MorphicDashboard() {
  const [systemStatus, setSystemStatus] = useState('NOMINAL');
  const [entropyRate, setEntropyRate] = useState(0.0124);
  const [logFeed, setLogFeed] = useState<string[]>([]);
  const [customPrompt, setCustomPrompt] = useState('');
  const [cipherText, setCipherText] = useState('SECURITY_KEY_ACCESS_LOCKED_0x99F');
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    'MORPHIC SYSTEM CONSOLE INITIALIZED. DIRECT EXECUTION MODE ACTIVE.',
    'TYPE /help TO SCAN DEPLOYED METHOD ENGINES.'
  ]);
  const terminalBottomRef = useRef<HTMLDivElement | null>(null);

  const playCyberSynthSound = (frequency: number, duration: number, type: 'sine' | 'square' | 'sawtooth' | 'triangle') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
      oscillator.connect(gainNode); gainNode.connect(audioCtx.destination);
      oscillator.start(); oscillator.stop(audioCtx.currentTime + duration);
    } catch {}
  };

    const handleTerminalCommand = (e: React.FormEvent) => {
    e.preventDefault();
    // Cleans up trailing spaces and strips out leading slashes completely
    const cmd = terminalInput.trim().toLowerCase().replace(/^\//, '');
    if (!cmd) return;

    let reply = `[ERROR] COMMAND '${terminalInput.trim()}' UNRECOGNIZED.`;
    playCyberSynthSound(300, 0.1, 'sawtooth');

    if (cmd === 'help') {
      reply = 'AVAILABLE OPS: /scan (Check anomalies) | /overload (Fluctuate stats) | /clear (Wipe console logs)';
      playCyberSynthSound(600, 0.1, 'sine');
    } else if (cmd === 'scan') {
      reply = '[DIAGNOSTIC] CORE TELEMETRY STATUS NOMINAL. CHANNELS SECURE.';
      playCyberSynthSound(900, 0.15, 'triangle');
    } else if (cmd === 'overload') {
      setEntropyRate(0.9999);
      setSystemStatus('CRITICAL_OVERFLOW');
      reply = '⚠️ WARNING: MATRIX ENTROPY FLOOD INJECTED INTO LINK LAYER!';
      playCyberSynthSound(150, 0.5, 'square');
      setTimeout(() => setSystemStatus('NOMINAL'), 3000);
    } else if (cmd === 'clear') {
      setTerminalHistory([]);
      setTerminalInput('');
      return;
    }

    setTerminalHistory(prev => [...prev, `> ${terminalInput}`, reply]);
    setTerminalInput('');
  };

  const runCipherDecryptionAnimation = () => {
    if (isDecrypting) return;
    setIsDecrypting(true); playCyberSynthSound(440, 0.4, 'sawtooth');
    const targetString = "ACCESS_GRANTED_CORE_NODE_STABLE_2026";
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_X//$$";
    let iterations = 0;
    const cipherInterval = setInterval(() => {
      setCipherText(prev => targetString.split("").map((char, index) => {
        if (index < iterations) return targetString[index];
        return characters[Math.floor(Math.random() * characters.length)];
      }).join(""));
      if (Math.random() > 0.4) playCyberSynthSound(1300, 0.03, 'square');
      iterations += 1/3;
      if (iterations >= targetString.length) {
        clearInterval(cipherInterval); setIsDecrypting(false); setCipherText(targetString); playCyberSynthSound(1800, 0.5, 'sine');
      }
    }, 40);
  };

  useEffect(() => {
    const statusInterval = setInterval(() => {
      if (systemStatus !== 'CRITICAL_OVERFLOW') setEntropyRate(parseFloat((0.01 + Math.random() * 0.03).toFixed(4)));
    }, 2000);
    const handleMutationEvent = () => {
      setSystemStatus('MUTATING');
      setLogFeed(prev => [`[${new Date().toLocaleTimeString()}] ⚡ METRIC TRIGGER // RUNNING SYNTHESIS...`, ...prev.slice(0, 3)]);
      playCyberSynthSound(880, 0.1, 'square');
      setTimeout(() => {
        setSystemStatus('NOMINAL'); setLogFeed(prev => [`[${new Date().toLocaleTimeString()}] ✨ EVOLUTION STABLE // NODE HOT-SWAPPED.`, ...prev]);
        playCyberSynthSound(2100, 0.4, 'sine');
      }, 4000);
    };
    window.addEventListener('morphic-update', handleMutationEvent);
    setLogFeed(['[SYSTEM INIT] Morphic complete multi-feature armed.', '[AWAITING FREQUENCY] Prompts active...']);
    return () => { clearInterval(statusInterval); window.removeEventListener('morphic-update', handleMutationEvent); };
  }, [systemStatus]);

  const sendCustomMutation = async (e: React.FormEvent) => {
    e.preventDefault(); if (!customPrompt.trim()) return;
    setSystemStatus('MUTATING'); window.dispatchEvent(new CustomEvent('morphic-update'));
    try {
      await fetch('/api/telemetry/mutate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customCommand: customPrompt }),
      });
      setCustomPrompt('');
    } catch {}
  };

  return (
    <div className="min-h-screen bg-[#030207] text-slate-100 font-mono p-6 lg:p-12 flex flex-col justify-between relative overflow-hidden cyber-grid select-none">
      <CyberParticleGrid />
      <header className="flex justify-between items-center border-b border-slate-800/80 pb-6 backdrop-blur-md z-10">
        <div className="flex items-center gap-4">
          <div className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <h1 className="text-xs font-black tracking-widest text-cyan-400 neon-text-cyan">MORPHIC // MULTI_FEATURE_MATRIX_v6.0</h1>
        </div>
        <div className="flex gap-8 text-[11px] font-bold text-slate-400">
          <div>ENTROPY: <span className="text-purple-400 font-black">{entropyRate}</span></div>
          <div>STATE: <span className="text-cyan-400 font-black">{systemStatus}</span></div>
        </div>
      </header>
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 my-auto z-10 py-6 relative">
        <div className="flex flex-col gap-6">
          <section className="bg-slate-950/60 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-5 h-[240px] flex flex-col justify-between shadow-2xl">
            <div className="text-[10px] font-black text-cyan-400 border-b border-slate-900 pb-2">🛰️ LIVE TELEMETRY LOGS</div>
            <div className="space-y-2 text-[11px] flex-1 overflow-hidden mt-2">
              {logFeed.map((log, idx) => <div key={idx} className={idx === 0 ? 'text-cyan-300 font-bold' : 'text-slate-500'}>{log}</div>)}
            </div>
            <div className="bg-slate-950 border border-slate-900 rounded-lg p-2 font-mono text-[11px] text-center text-amber-400 font-bold mb-2">{cipherText}</div>
            <button onClick={runCipherDecryptionAnimation} disabled={isDecrypting} className="w-full py-1.5 bg-gradient-to-r from-amber-600 to-yellow-500 text-slate-950 font-black text-[10px] rounded-lg uppercase tracking-widest transition-all">
              {isDecrypting ? "DECRYPTING..." : "DECRYPT SECURITY KEY"}
            </button>
          </section>
          <section className="bg-slate-950/80 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-4 h-[220px] flex flex-col justify-between shadow-2xl">
            <div className="text-[10px] font-black text-purple-400 border-b border-slate-900 pb-1.5 mb-2">⌨️ TERMINAL MATRIX LINK</div>
            <div className="flex-1 overflow-y-auto text-[11px] text-purple-300 space-y-1.5 select-text">
              {terminalHistory.map((line, idx) => <div key={idx} className={line.startsWith('>') ? 'text-cyan-400 font-bold' : 'text-purple-300/80'}>{line}</div>)}
              <div ref={terminalBottomRef} />
            </div>
                        <form onSubmit={handleTerminalCommand} className="mt-2 border-t border-slate-900 pt-2 flex items-center">
              <span className="text-cyan-400 text-xs font-bold mr-2 select-none font-mono">&gt;</span>
              <input 
                type="text" 
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Type /help..."
                className="flex-1 bg-transparent text-xs text-cyan-300 focus:outline-none font-mono placeholder-purple-900/40 w-full"
              />
            </form>

          </section>
        </div>
        <section className="lg:col-span-2 bg-gradient-to-b from-slate-950/60 to-slate-950/20 border border-slate-800/80 rounded-2xl p-8 backdrop-blur-xl neon-card-glow min-h-[480px] flex flex-col justify-between">
          <div className="border-b border-slate-900 pb-4 mb-4">
            <span className="text-[11px] font-black text-purple-400 block mb-1 uppercase">🔮 EXPERIMENTAL SYNTHESIS ZONE</span>
            <p className="text-xs text-slate-400">Prompt code variations below, trigger terminal shells, or move your cursor to sweep particles.</p>
          </div>
          <form onSubmit={sendCustomMutation} className="mb-6 flex gap-3">
            <input type="text" value={customPrompt} onChange={(e) => setCustomPrompt(e.target.value)} placeholder="Generate layout structure..." className="flex-1 bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/60 transition-all" />
            <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs rounded-xl tracking-wider hover:opacity-90">INJECT_UI</button>
          </form>
          <div className="my-auto py-2"><MorphicContainer /></div>
          <div className="text-[10px] text-slate-500 font-bold text-right pt-4 border-t border-slate-900/60">OPERATORS PROTOCOL STATUS: <span className="text-purple-400 font-black">ALL INTERACTIVE LAYERS ONLINE</span></div>
        </section>
      </main>
      

      <footer className="border-t border-slate-900 pt-6 flex justify-between text-[10px] text-slate-500 font-medium z-10">
        <div>PRODUCTION MATRIX LAYER ACTIVE</div>
        <div className="text-cyan-500/40 font-bold tracking-widest uppercase">STATE ACTIVE</div>
      </footer>
    </div>
  );
}
