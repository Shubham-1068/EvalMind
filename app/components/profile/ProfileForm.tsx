'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
interface ProfileFormProps {
  selectedAvatar: string;
  onUpdate?: () => void;
}

export default function ProfileForm({ selectedAvatar, onUpdate }: ProfileFormProps) {
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    async function loadProfile() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      try {
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;
        const response = await fetch(`${backendUrl}/profile/${session.user.id}`);
        const data = await response.json();
        
        if (data) {
          setFullName(data.full_name || '');
        }
      } catch (error) {
        // Profile load failed
      } finally {
        setFetching(false);
      }
    }

    loadProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('Not authenticated');

      const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
      if (!BASE_URL) {
        throw new Error("Backend URL not configured");
      }

      const payload = {
        full_name: fullName || "",
        avatar: selectedAvatar || "smile"
      };


      const response = await fetch(`${BASE_URL}/profile/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session.access_token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.detail || "Profile update failed");
      }

      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      
      // Refresh parent profile state
      onUpdate?.();

      // Sync Supabase auth metadata
      await supabase.auth.updateUser({
        data: {
          full_name: payload.full_name,
          avatar: payload.avatar
        }
      });
    } catch (error: any) {
      // Profile update failed
      setMessage({ type: 'error', text: error.message || 'Failed to update profile.' });
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="h-48 animate-pulse rounded-2xl bg-zinc-100 dark:bg-zinc-900" />;
  }

  return (
    <form onSubmit={handleSave} className="surface-panel space-y-8 rounded-2xl p-6 sm:p-8">
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">Full Name</label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Enter your full name"
          className="quiet-input font-medium"
          required
        />
      </div>

      {message && (
        <div className={`flex items-center gap-2 rounded-xl border p-4 text-sm font-semibold ${
          message.type === 'success' ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600' : 'border-rose-500/20 bg-rose-500/10 text-rose-600'
        }`}>
          <span className="material-symbols-outlined">{message.type === 'success' ? 'check_circle' : 'error'}</span>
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
            Saving Changes...
          </>
        ) : (
          'Save Profile Settings'
        )}
      </button>
    </form>
  );
}
