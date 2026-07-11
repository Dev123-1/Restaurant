import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { loadAdminSession } from '../lib/adminAuth';

export default function ProtectedRoute({ children, session: sessionProp }) {
  const [session, setSession] = useState(sessionProp || loadAdminSession());
  const [loading, setLoading] = useState(!sessionProp && !loadAdminSession());

  useEffect(() => {
    const storedSession = sessionProp || loadAdminSession();
    setSession(storedSession);
    setLoading(false);
  }, [sessionProp]);

  if (loading) return <div className="py-10 text-center">Loading...</div>;
  if (!session) return <Navigate to="/admin/login" replace />;

  return children;
}
