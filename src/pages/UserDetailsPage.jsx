import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  User as UserIcon, 
  Mail, 
  MapPin, 
  Shield, 
  Calendar, 
  ArrowLeft,
  Loader2,
  Phone,
  Cpu
} from 'lucide-react';
import { cn } from '../utils/cn';
import { LoadingScreen } from '../shared';

const UserDetailsPage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await api.get(`/users/${userId}`);
        setUser(response.data);
      } catch (error) {
        console.error('Failed to fetch user details:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserDetails();
  }, [userId]);

  if (loading) {
    return <LoadingScreen label="Loading user profile" />;
  }

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 font-bold">User not found</p>
        <button 
          onClick={() => navigate('/users')}
          className="mt-4 text-primary-600 font-bold hover:underline"
        >
          Back to Users
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/users')}
            className="p-2 border border-[#EAECEF] bg-white hover:bg-gray-50 rounded-lg transition-colors text-gray-600"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="portal-h1">User Profile Details</h1>
            <p className="portal-subtitle">Viewing information and associated addresses for {user.full_name}.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* User Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-[#EAECEF] p-5 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#F4F5F6] border border-[#EAECEF] flex items-center justify-center text-gray-800 text-xl font-semibold mb-3">
              {user.full_name?.[0]?.toUpperCase()}
            </div>
            <h2 className="portal-h2">{user.full_name}</h2>
            <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1 font-medium mb-6">
              <Mail size={14} />
              <span>{user.email}</span>
            </div>

            <div className="w-full space-y-3 pt-6 border-t border-[#EAECEF]">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 font-semibold uppercase tracking-wider text-xs">Status</span>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold uppercase",
                  user.is_active ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-red-50 text-red-600 border border-red-100"
                )}>
                  {user.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 font-semibold uppercase tracking-wider text-xs">Joined</span>
                <span className="text-gray-900 font-bold">{new Date(user.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#EAECEF] p-5">
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Roles &amp; Permissions</h4>
            <div className="flex flex-wrap gap-2">
              {user.roles?.map(role => (
                <div key={role.id} className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F4F5F6] text-gray-800 rounded-md border border-[#EAECEF]">
                  <Shield size={13} />
                  <span className="text-xs font-medium">{role.name}</span>
                </div>
              ))}
              {(!user.roles || user.roles.length === 0) && (
                <p className="text-gray-400 text-xs">No roles assigned.</p>
              )}
            </div>
          </div>

          {/* Account Origin Card */}
          <div className="bg-white rounded-xl border border-[#EAECEF] p-5">
            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Cpu size={16} className="text-amber-600" />
              Creation & API Origin
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 font-semibold uppercase tracking-wider text-xs">Creation Source</span>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold uppercase",
                  user.creation_source === 'EXTERNAL_API' || user.created_by_app_id
                    ? "bg-amber-50 text-amber-700 border border-amber-200/60"
                    : "bg-gray-100 text-gray-700 border border-[#EAECEF]"
                )}>
                  {user.creation_source === 'EXTERNAL_API' || user.created_by_app_id ? 'External API Key' : 'Portal Admin'}
                </span>
              </div>

              {user.created_by_app_name && (
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 font-semibold uppercase tracking-wider text-xs">App Name</span>
                  <span className="text-gray-900 font-bold">{user.created_by_app_name}</span>
                </div>
              )}

              {user.created_by_app_id && (
                <div className="flex flex-col gap-1 pt-2 border-t border-[#EAECEF]">
                  <span className="text-gray-500 font-semibold uppercase tracking-wider text-xs">Application ID</span>
                  <code className="px-3 py-1.5 bg-gray-50 border border-[#EAECEF] rounded-lg text-xs font-mono text-gray-600 break-all select-all">
                    {user.created_by_app_id}
                  </code>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Addresses Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-[#EAECEF] overflow-hidden">
            <div className="p-5 border-b border-[#EAECEF] bg-[#FAFAFA] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <MapPin className="text-gray-500" size={16} />
                Connected Addresses
              </h3>
            </div>
            
            <div className="p-6">
              {user.addresses && user.addresses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.addresses.map((address) => (
                    <div key={address.id} className="p-6 rounded-xl border border-[#EAECEF] bg-gray-50/50 hover:border-primary-200 transition-all group">
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-2 bg-white rounded-lg shadow-sm text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                          <MapPin size={18} />
                        </div>
                      </div>
                      <h4 className="font-bold text-gray-900 mb-1">{address.full_name}</h4>
                      <div className="space-y-1 text-sm text-gray-500 font-medium">
                        <p className="flex items-center gap-2">
                          <Phone size={14} className="text-gray-400" />
                          {address.phone_number}
                        </p>
                        <p className="mt-2 leading-relaxed">
                          {address.address_line}<br />
                          {address.city}, {address.state} - {address.postal_code}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50/50 rounded-xl border border-dashed border-[#EAECEF]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mx-auto mb-3">
                    <MapPin size={24} />
                  </div>
                  <p className="text-gray-500 font-bold">No addresses found</p>
                  <p className="text-gray-400 text-sm mt-1">This user hasn't connected any addresses yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;

