import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Requests() {
  const [sent, setSent] = useState([]);
  const [received, setReceived] = useState([]);
  const [err, setErr] = useState('');

  const fetch = async () => {
    try {
      const [sRes, rRes] = await Promise.all([api.get('/requests/sent'), api.get('/requests/received')]);
      setSent(sRes.data);
      setReceived(rRes.data);
    } catch (e) {
      console.error(e);
      setErr('Failed to fetch requests');
    }
  };

  useEffect(() => { fetch(); }, []);

  const takeAction = async (id, action) => {
    try {
      await api.patch(`/requests/${id}`, { action });
      fetch();
    } catch (e) {
      console.error(e);
      setErr('Action failed');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Requests</h2>
      {err && <p style={{ color: 'red' }}>{err}</p>}
      <h3>Received</h3>
      {received.map(r => (
        <div key={r._id} style={{ border: '1px solid #ddd', padding: 10, marginBottom: 8 }}>
          <p><strong>{r.from?.name}</strong> requested your skill <em>{r.skill?.title}</em></p>
          <p>{r.message}</p>
          <p>Status: {r.status}</p>
          {r.status === 'pending' && (
            <>
              <button onClick={() => takeAction(r._id, 'accept')}>Accept</button>
              <button onClick={() => takeAction(r._id, 'reject')}>Reject</button>
            </>
          )}
        </div>
      ))}
      <h3>Sent</h3>
      {sent.map(r => (
        <div key={r._id} style={{ border: '1px solid #ddd', padding: 10, marginBottom: 8 }}>
          <p>You requested <em>{r.skill?.title}</em> from <strong>{r.to?.name}</strong></p>
          <p>Status: {r.status}</p>
          {r.status === 'pending' && <button onClick={() => takeAction(r._id, 'cancel')}>Cancel</button>}
        </div>
      ))}
    </div>
  );
}
