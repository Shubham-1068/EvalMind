'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function SupportForm() {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Not authenticated');

      const userEmail = session.user.email;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "https://evalmind-ai.onrender.com";
      

      const response = await fetch(`${backendUrl}/support/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
          subject: subject,
          description: description,
          user_email: userEmail
        })
      });

      const data = await response.json();

      if (!response.ok) {
        // Support request failed
        throw new Error(data?.detail || "Request failed");
      }

      setSubject('');
      setDescription('');
      setMessage({ 
        type: 'success', 
        text: 'Your request has been submitted! We will get back to you soon.' 
      });
    } catch (error: any) {
      // Support error
      setMessage({ type: 'error', text: error.message || 'Failed to submit request. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="surface-panel space-y-6 rounded-2xl p-6 sm:p-8">
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Subject</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Issue with payment, evaluation, etc."
          className="quiet-input font-medium"
          required
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your issue in detail..."
          rows={4}
          className="quiet-input resize-none font-medium"
          required
        />
      </div>

      {message && (
        <div className={`flex items-center gap-2 rounded-xl border p-4 text-sm font-semibold ${
          message.type === 'success' ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600' : 'border-rose-500/20 bg-rose-500/10 text-rose-600'
        }`}>
          <span className="material-symbols-outlined">{message.type === 'success' ? 'verified' : 'error'}</span>
          {message.text}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="primary-action flex w-full items-center justify-center gap-2 px-5 py-3 disabled:opacity-50"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <span className="material-symbols-outlined text-[20px]">send</span>
            Submit Support Request
          </>
        )}
      </button>
    </form>
  );
}
