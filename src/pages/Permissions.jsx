import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Shield as ShieldIcon, 
  Plus, 
  Trash2, 
  Search,
  X,
  Check,
  Loader2,
  Lock,
  Zap,
  Fingerprint
} from 'lucide-react';
import { cn } from '../utils/cn';

const PermissionModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    resource: '',
    action: ''
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    setFormData({ name: '', description: '', resource: '', action: '' });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-xl border border-[#EAECEF] w-full max-w-lg">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#F4F5F6] border border-[#EAECEF] text-gray-700 rounded-lg flex items-center justify-center">
              <Plus size={18} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Configure Permission</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-[#F4F5F6] rounded-lg transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Permission Name</label>
              <input
                type="text"
                required
                placeholder="e.g. users_read_all"
                className="w-full bg-gray-50 border border-[#EAECEF] p-3.5 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">Resource</label>
                 <input
                   type="text"
                   required
                   placeholder="e.g. users, systems"
                   className="w-full bg-gray-50 border border-[#EAECEF] p-3.5 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900"
                   value={formData.resource}
                   onChange={e => setFormData({...formData, resource: e.target.value})}
                 />
               </div>
               <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">Action</label>
                 <input
                   type="text"
                   required
                   placeholder="e.g. read, write, delete"
                   className="w-full bg-gray-50 border border-[#EAECEF] p-3.5 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900"
                   value={formData.action}
                   onChange={e => setFormData({...formData, action: e.target.value})}
                 />
               </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
              <textarea
                placeholder="Describe what this permission enables..."
                rows="3"
                className="w-full bg-gray-50 border border-[#EAECEF] p-3.5 rounded-xl focus:ring-2 focus:ring-primary-500 focus:bg-white focus:outline-none transition-all placeholder:text-gray-400 font-medium text-sm text-gray-900 resize-none"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-4 border-t border-[#EAECEF]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#EAECEF] text-gray-700 font-medium hover:bg-gray-50 rounded-lg transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-[#141517] text-white font-medium rounded-lg hover:bg-zinc-800 transition-colors text-sm disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Check size={18} />}
              {loading ? 'Creating...' : 'Create Permission'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Permissions = () => {

  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPermissions();
  }, []);

  const fetchPermissions = async () => {
    setLoading(true);
    try {
      const response = await api.get('/rbac/permissions');
      setPermissions(response.data);
    } catch (error) {
      console.error('Failed to fetch permissions', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePermission = async (formData) => {
    try {
      await api.post('/rbac/permissions', formData);
      setIsModalOpen(false);
      fetchPermissions();
    } catch (error) {
      alert(error.response?.data?.detail || 'Failed to create permission');
    }
  };

  const filteredPermissions = permissions.filter(perm => 
    perm.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    perm.resource?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    perm.action?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="portal-h1">Permissions Registry</h1>
          <p className="portal-subtitle">Fine-grained access control nodes for application resources.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#141517] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-zinc-800 transition-colors self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>New Permission</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#EAECEF] overflow-hidden flex flex-col">
        <div className="p-4 border-b border-[#EAECEF] flex items-center">
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Filter permissions by resource, action, or name..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-[#EAECEF] rounded-lg text-sm focus:border-[#141517] transition-colors outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
          {loading ? (
            <div className="col-span-full py-16 text-center text-gray-400 text-sm">
               Loading permission registry...
            </div>
          ) : filteredPermissions.length === 0 ? (
            <div className="col-span-full py-16 text-center flex flex-col items-center">
               <ShieldIcon className="text-gray-300 mb-3" size={40} />
               <p className="text-gray-700 font-medium">No permissions found</p>
            </div>
          ) : (
            filteredPermissions.map(perm => (
              <div key={perm.id} className="p-5 rounded-xl border border-[#EAECEF] bg-white hover:border-gray-300 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                   <div className="w-8 h-8 rounded-lg bg-[#F4F5F6] border border-[#EAECEF] flex items-center justify-center text-gray-700">
                      <Zap size={15} />
                   </div>
                   <span className="text-xs font-medium text-gray-700 uppercase bg-[#F4F5F6] px-2 py-0.5 rounded-md border border-[#EAECEF]">
                      {perm.action}
                   </span>
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">{perm.name}</h3>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2.5">{perm.resource}</p>
                <p className="text-xs text-gray-500 border-t border-[#EAECEF] pt-2.5">
                  {perm.description || 'System security permission node.'}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      <PermissionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreatePermission}
      />
    </div>
  );
};

export default Permissions;

