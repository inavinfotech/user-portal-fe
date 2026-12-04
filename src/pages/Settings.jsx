import React, { useEffect, useState } from 'react';
import { Save, Shield } from 'lucide-react';
import api from '../services/api';
import { usePortalQuery, invalidatePortalQueries, useToast } from '../shared';

const Settings = () => {
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const { data, loading } = usePortalQuery(
    'user-settings',
    async () => (await api.get('/settings/')).data,
    { staleTime: 30000 }
  );

  const [form, setForm] = useState({
    session_ttl_minutes: 480,
    password_min_length: 8,
    allow_self_registration: false,
    enforce_single_session: false,
    default_role: 'user',
  });

  useEffect(() => {
    if (data) setForm((prev) => ({ ...prev, ...data }));
  }, [data]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings/', {
        ...form,
        session_ttl_minutes: Number(form.session_ttl_minutes),
        password_min_length: Number(form.password_min_length),
      });
      invalidatePortalQueries('user-settings');
      toast.success('Identity settings saved');
    } catch (err) {
      toast.error(err?.response?.data?.detail || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="portal-h1">Portal Settings</h1>
        <p className="portal-subtitle">
          Configure session lifetimes, password rules, and global identity defaults.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="portal-card bg-white rounded-xl border border-[#EAECEF] p-5 space-y-5 w-full"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#EAECEF]">
          <Shield className="w-5 h-5 text-primary-600" />
          <h2 className="portal-h2">Security & Session Policy</h2>
        </div>

        {loading ? (
          <div className="h-40 rounded-xl bg-gray-100 animate-pulse" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Session TTL (minutes)
              </label>
              <input
                type="number"
                min={5}
                value={form.session_ttl_minutes}
                onChange={(e) => setForm((f) => ({ ...f, session_ttl_minutes: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#EAECEF] rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Minimum Password Length
              </label>
              <input
                type="number"
                min={6}
                max={64}
                value={form.password_min_length}
                onChange={(e) => setForm((f) => ({ ...f, password_min_length: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#EAECEF] rounded-xl"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Default New User Role
              </label>
              <input
                type="text"
                value={form.default_role}
                onChange={(e) => setForm((f) => ({ ...f, default_role: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-[#EAECEF] rounded-xl"
              />
            </div>

            <div className="sm:col-span-2 space-y-2.5 pt-2">
              <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.enforce_single_session)}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, enforce_single_session: e.target.checked }))
                  }
                  className="rounded border-gray-300 text-primary-600"
                />
                <span>Enforce single active session per user</span>
              </label>
              <label className="flex items-center gap-2.5 text-sm text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(form.allow_self_registration)}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, allow_self_registration: e.target.checked }))
                  }
                  className="rounded border-gray-300 text-primary-600"
                />
                <span>Allow external self-registration via API</span>
              </label>
            </div>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            disabled={saving || loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;

