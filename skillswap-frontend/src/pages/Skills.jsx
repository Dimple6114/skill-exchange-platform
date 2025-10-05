import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Skills() {
  const { user } = useAuth();
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await api.get('/skills');
        setSkills(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load skills');
      }
    };
    fetch();
  }, []);

  const sendRequest = async (skillId) => {
    setError(''); setMsg('');
    try {
      const res = await api.post('/requests', { skillId, message: 'Hi! I want to swap for this skill.' });
      setMsg('Request sent!');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || 'Failed to send request');
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>All Skills</h2>
      {msg && <p style={{ color: 'green' }}>{msg}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {skills.map(s => (
          <li key={s._id} style={{ border: '1px solid #eee', padding: 12, marginBottom: 10 }}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <p><small>Owner: {s.owner?.name || '—'}</small></p>
            {user && s.owner && s.owner._id === user._id ? (
              <em>Your skill</em>
            ) : (
              <button onClick={() => sendRequest(s._id)}>Request Swap</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
