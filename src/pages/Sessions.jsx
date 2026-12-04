import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Activity, 
  Trash2, 
  Monitor, 
  Globe, 
  Clock, 
  ShieldX,
  Smartphone,
  CheckCircle2,
  XCircle,
  ChevronRight
} from 'lucide-react';


const Sessions = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await api.get('/sessions/active');
      setSessions(response.data);
    } catch (error) {
      console.error('Failed to fetch sessions', error);
    } finally {
      setLoading(false);
    }
  };

  const revokeSession = async (jti) => {
    if (!window.confirm('Terminating this session will force an immediate logout on that device.')) return;
    try {
      await api.post('/sessions/revoke', { token_jti: jti });
      fetchSessions();
    } catch (error) {
      alert('Failed to revoke session');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="portal-h1">Active Sessions</h1>
          <p className="portal-subtitle">Monitor and manage active portal sessions across your devices.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#EAECEF] overflow-hidden divide-y divide-[#EAECEF]">
        {loading ? (
          <div className="py-16 text-center text-gray-400 text-sm">
             Loading active session list...
          </div>
        ) : sessions.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center">
             <ShieldX className="text-gray-300 mb-3" size={40} />
             <p className="text-gray-700 font-medium">No active sessions tracked</p>
             <p className="text-gray-400 text-sm mt-1">Authenticated sessions will appear here.</p>
          </div>
        ) : (
          sessions.map(sess => (
            <div key={sess.id} className="p-5 hover:bg-gray-50/60 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                 <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#F4F5F6] border border-[#EAECEF] rounded-lg flex items-center justify-center text-gray-700 shrink-0">
                       {sess.user_agent?.toLowerCase().includes('mobile') ? <Smartphone size={20} /> : <Monitor size={20} />}
                    </div>
                    <div className="space-y-2">
                       <div>
                         <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-gray-900 tracking-tight">
                               {sess.user_agent?.split('(')[0] || 'Unknown Device'}
                            </h3>
                            {sess.token_jti === localStorage.getItem('token_jti') ? (
                               <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-100 flex items-center gap-1">
                                  <CheckCircle2 size={12} /> Current Device
                               </span>
                            ) : null}
                         </div>
                         <p className="text-xs text-gray-400 font-medium italic mt-0.5">{sess.user_agent}</p>
                       </div>

                       <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500">
                          <div className="flex items-center gap-1.5">
                             <Globe size={14} className="text-gray-400" />
                             <span>{sess.ip_address || '127.0.0.1'}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                             <Clock size={14} className="text-gray-400" />
                             <span>Expires: {new Date(sess.expires_at).toLocaleString()}</span>
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="flex shrink-0">
                    <button 
                      onClick={() => revokeSession(sess.token_jti)}
                      className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                    >
                      <Trash2 size={14} />
                      Revoke
                    </button>
                 </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="banner-pastel-sand rounded-xl p-5 flex items-start gap-3.5">
         <div className="w-9 h-9 bg-white/80 border border-[#E6D7B7] rounded-lg flex items-center justify-center text-gray-800 shrink-0">
            <ShieldX size={18} />
         </div>
         <div>
            <h3 className="text-sm font-semibold text-gray-900">Security Recommendation</h3>
            <p className="text-gray-600 text-xs mt-1 leading-relaxed">
               If you recognize unfamiliar devices or unexpected locations, revoke their sessions immediately to safeguard your account.
            </p>
         </div>
      </div>
    </div>
  );
};

export default Sessions;
