import React from 'react';
import api from '../services/api';
import { ApiKeysManager, invalidatePortalQueries, usePortalQuery } from '../shared';

const Applications = () => {
  const { data: apps = [], loading } = usePortalQuery(
    'user-apps',
    async () => (await api.get('/applications/')).data,
    { staleTime: 30000 }
  );

  const handleCreateApp = async (form) => {
    const res = await api.post('/applications/', {
      name: form.name,
      description: form.description || '',
      is_active: true,
    });
    invalidatePortalQueries('user-apps');
    return {
      ...res.data,
      api_key: res.data.client_id,
    };
  };

  const handleUpdateApp = async (app, form) => {
    await api.put(`/applications/${app.id}`, {
      name: form.name,
      description: form.description,
      is_active: app.is_active,
    });
    invalidatePortalQueries('user-apps');
  };

  const handleToggleStatus = async (app) => {
    await api.put(`/applications/${app.id}`, { is_active: !app.is_active });
    invalidatePortalQueries('user-apps');
  };

  const handleRotateSecret = async (app) => {
    const res = await api.post(`/applications/${app.client_id}/regenerate-secret`);
    invalidatePortalQueries('user-apps');
    return {
      ...res.data,
      api_key: res.data.client_id,
    };
  };

  const handleDeleteApp = async (app) => {
    await api.delete(`/applications/${app.id}`);
    invalidatePortalQueries('user-apps');
  };

  return (
    <ApiKeysManager
      title="Apps & API Keys"
      subtitle="Register client portals and manage M2M authentication credentials."
      apps={apps}
      loading={loading}
      apiBaseUrl={import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001/api/v1'}
      sampleEndpoint="/external/validate-token"
      supportsMode={false}
      supportsDomains={false}
      supportsWebhook={false}
      supportsRotate={true}
      supportsEdit={true}
      extraFields={[
        { key: 'description', label: 'Description', placeholder: 'e.g. Order Portal SSO integration' },
      ]}
      onCreateApp={handleCreateApp}
      onUpdateApp={handleUpdateApp}
      onToggleStatus={handleToggleStatus}
      onRotateSecret={handleRotateSecret}
      onDeleteApp={handleDeleteApp}
    />
  );
};

export default Applications;
