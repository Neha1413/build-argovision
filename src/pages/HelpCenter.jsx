import React, { useState } from 'react';
import { HelpCircle, Search, ChevronDown, ChevronUp, MessageSquare, BookOpen, Mail } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { Button } from '../components/ui/Button';
import { helpFaqs } from '../data/mockData';
import toast from 'react-hot-toast';

export const HelpCenter = () => {
  const [openIdx, setOpenIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = helpFaqs.filter(f =>
    f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-3 py-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-500 text-xs font-bold">
          <HelpCircle className="w-4 h-4" />
          <span>Documentation & Knowledge Base</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          How can we assist your farm operation?
        </h1>

        <div className="relative max-w-xl mx-auto pt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs, sensor calibration guides, API docs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 text-sm rounded-2xl glass-input focus:ring-2 focus:ring-brand-500/40 focus:outline-none"
          />
        </div>
      </div>

      {/* FAQs Accordion */}
      <GlassCard className="p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Frequently Asked Questions</h3>

        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-slate-200/60 dark:border-agrodark-border rounded-2xl overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-slate-900 dark:text-white hover:bg-brand-500/5 transition-colors"
              >
                <span>{faq.q}</span>
                {openIdx === idx ? <ChevronUp className="w-4 h-4 text-brand-500" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {openIdx === idx && (
                <div className="p-4 pt-0 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-agrodark-border/50 bg-slate-50/50 dark:bg-agrodark-bg/40">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Support Box */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <GlassCard className="p-6 flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-500">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Live Agronomist Chat</h4>
            <p className="text-xs text-slate-500 mb-2">Speak directly with our soil scientists</p>
            <Button size="sm" variant="primary" onClick={() => toast.success("Connected to Agronomist Chat Agent")}>
              Start Live Chat
            </Button>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Email Engineering Support</h4>
            <p className="text-xs text-slate-500 mb-2">Response within 2 hours</p>
            <Button size="sm" variant="secondary" onClick={() => toast.success("Support ticket created (#AG-9941)")}>
              Submit Ticket
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
