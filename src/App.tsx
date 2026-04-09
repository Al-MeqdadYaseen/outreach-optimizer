/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { motion } from 'motion/react';
import { Sparkles, Copy, Check, Loader2, ArrowRight, Building2, MessageSquareText } from 'lucide-react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [websiteText, setWebsiteText] = useState('');
  const [genericPitch, setGenericPitch] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState('');
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    'Analyzing client website...',
    'Extracting key pain points...',
    'Aligning your value proposition...',
    'Drafting personalized email...',
    'Polishing the final copy...'
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isGenerating) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => Math.min(prev + 1, loadingMessages.length - 1));
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async () => {
    if (!websiteText.trim() || !genericPitch.trim()) {
      setError('Please provide both the client website text and your generic pitch.');
      return;
    }

    setIsGenerating(true);
    setError('');
    setGeneratedEmail('');

    try {
      const prompt = `You are an expert B2B sales copywriter. Your goal is to write a highly customized cold outreach email that gets replies.

I am providing you with two pieces of information:
1. TEXT FROM CLIENT'S WEBSITE: This is text copied from the potential client's website. Use this to understand what they do, who they serve, and what their current pain points, goals, or focus areas might be.
2. MY GENERIC PITCH: This is my standard value proposition and pitch.

Your task:
1. Extract the implicit or explicit pain points and goals from the client's website text.
2. Rewrite my generic pitch so that it directly speaks to those specific pain points and goals.
3. The resulting email should feel highly personalized, demonstrating that I have researched their company.
4. Keep the email concise, professional, and focused on the value we can provide to them.
5. Include a clear, low-friction call to action (CTA).
6. Suggest a compelling subject line at the very top, prefixed with "Subject: ".

TEXT FROM CLIENT'S WEBSITE:
"""
${websiteText}
"""

MY GENERIC PITCH:
"""
${genericPitch}
"""

Output ONLY the final customized email content (including the subject line). Do not include any meta-commentary or explanations. Just the email body.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setGeneratedEmail(response.text || 'Failed to generate email content.');
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the email. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedEmail) return;
    try {
      await navigator.clipboard.writeText(generatedEmail);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-100">
      {/* Header */}
      <header className="bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500/10 p-2 rounded-xl border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-zinc-100">Outreach Optimizer</h1>
          </div>
          <div className="text-xs font-mono text-cyan-500/70 uppercase tracking-widest">v2.0 // Tech_Theme</div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left Column: Inputs */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight mb-2 text-zinc-100">Craft Your Message</h2>
              <p className="text-zinc-400 text-sm">Provide the client's context and your core pitch to generate a highly tailored outreach email.</p>
            </div>

            <div className="space-y-5">
              {/* Client Website Text Input */}
              <div className="space-y-2">
                <label htmlFor="websiteText" className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                  <Building2 className="w-4 h-4 text-cyan-500/70" />
                  Client Website Text
                </label>
                <textarea
                  id="websiteText"
                  value={websiteText}
                  onChange={(e) => setWebsiteText(e.target.value)}
                  placeholder="Paste text from their About Us page, recent blog posts, or product descriptions..."
                  className="w-full h-48 p-4 bg-zinc-900/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 resize-none transition-all placeholder:text-zinc-600 text-zinc-300 text-sm font-mono"
                />
              </div>

              {/* Generic Pitch Input */}
              <div className="space-y-2">
                <label htmlFor="genericPitch" className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                  <MessageSquareText className="w-4 h-4 text-cyan-500/70" />
                  Your Generic Pitch
                </label>
                <textarea
                  id="genericPitch"
                  value={genericPitch}
                  onChange={(e) => setGenericPitch(e.target.value)}
                  placeholder="Paste your standard value proposition, what you do, and your typical call to action..."
                  className="w-full h-40 p-4 bg-zinc-900/50 border border-white/10 rounded-xl focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 resize-none transition-all placeholder:text-zinc-600 text-zinc-300 text-sm font-mono"
                />
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="p-3 bg-red-500/10 text-red-400 text-sm rounded-lg border border-red-500/20 font-mono"
                >
                  {error}
                </motion.div>
              )}

              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full flex items-center justify-center gap-2 bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-400 font-mono uppercase tracking-wider text-sm py-4 px-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-cyan-500/30 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Initialize Generation
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Output */}
          <div className="lg:pl-8 lg:border-l border-white/10 flex flex-col h-full min-h-[500px]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold tracking-tight text-zinc-100">Generated Output</h2>
              {generatedEmail && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-cyan-400 transition-colors bg-zinc-900/50 px-3 py-2 rounded-lg border border-white/10 hover:border-cyan-500/30"
                >
                  {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {isCopied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>

            <div className="flex-grow relative">
              {isGenerating ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-cyan-500 bg-zinc-900/30 rounded-2xl border border-white/5 backdrop-blur-sm">
                  <Loader2 className="w-8 h-8 animate-spin mb-4" />
                  <motion.p
                    key={loadingStep}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm font-mono tracking-wider"
                  >
                    {loadingMessages[loadingStep]}
                  </motion.p>
                </div>
              ) : generatedEmail ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-zinc-900/50 border border-white/10 rounded-2xl p-6 overflow-auto whitespace-pre-wrap text-zinc-300 leading-relaxed text-sm shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]"
                >
                  {generatedEmail}
                </motion.div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 bg-zinc-900/20 rounded-2xl border border-dashed border-white/10 p-8 text-center">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mb-4 border border-white/5 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                    <ArrowRight className="w-6 h-6 text-zinc-600" />
                  </div>
                  <p className="text-sm font-mono uppercase tracking-wider text-zinc-500">Awaiting Input</p>
                  <p className="text-xs mt-2 text-zinc-600 max-w-xs">System ready to merge pitch data with target parameters.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
