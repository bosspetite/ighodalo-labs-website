// Shared test fixtures. Not a test file itself.
export const shared = { fullName: 'Ada Builder', email: 'ADA@EXAMPLE.COM', location: 'Lagos', links: 'https://example.com', consentToContact: 'true' };
export const founder = { ...shared, path: 'founder', description: 'A practical company serving a clear market need with structured execution and customer validation.', entryState: 'Product', operatingContext: '', evidence: '' };
export const builder = { ...shared, path: 'builder', primaryCapability: 'Operations & Finance', experience: 'Experienced, 3 to 5 years', availability: 'Part-time, 6 to 15 hours / week', portfolioLinks: 'https://example.com/work' };
export const community = { ...shared, path: 'community', communityName: 'Operators Network', category: 'operations', communityDescription: 'We bring experienced operators and practical systems to support venture building.' };

export function memoryDeps({ existing = null, notificationFails = false, acknowledgementFails = false, databaseFails = false, storageFails = false, stateUpdateFails = false } = {}) {
  const calls = { inserts: 0, uploads: 0, notifications: 0, acknowledgements: 0, updates: [], rows: [] };
  const stored = { id: 'app-1', reference: 'ILF-000001', created_at: '2026-09-17T10:00:00.000Z' };
  return {
    calls,
    deps: {
      findApplication: async () => existing,
      uploadPrivateAttachment: async () => { calls.uploads++; if (storageFails) throw Object.assign(new Error('storage'), { safeCode: 'attachment_upload_failed' }); },
      insertApplication: async row => { calls.inserts++; calls.rows.push(row); if (databaseFails) throw Object.assign(new Error('database'), { safeCode: 'database_write_failed' }); return { ...row, ...stored }; },
      updateApplication: async (_id, values) => { calls.updates.push(values); if (stateUpdateFails) throw Object.assign(new Error('database'), { safeCode: 'database_update_failed' }); },
      sendNotification: async () => { calls.notifications++; if (notificationFails) throw Object.assign(new Error('failed'), { safeCode: 'email_provider_failed' }); },
      sendAcknowledgement: async () => { calls.acknowledgements++; if (acknowledgementFails) throw Object.assign(new Error('failed'), { safeCode: 'email_provider_failed' }); }
    }
  };
}
