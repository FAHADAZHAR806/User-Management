import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUsers } from '../context/UserContext';
import UserForm from '../components/UserForm';
import Loader from '../components/Loader';

export default function EditUser() {
  const { id }           = useParams();
  const navigate         = useNavigate();
  const { updateUser }   = useUsers();
  const [user, setUser]  = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`https://dummyjson.com/users/${id}`);
        if (!cancelled) setUser(data);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => { cancelled = true; };
  }, [id]);

  const handleSubmit = (payload) => updateUser(+id, payload);

  if (loading) return <Loader message="Loading user…" />;

  if (error) {
    return (
      <div className="page-content">
        <div className="page-wrapper">
          <div className="empty-state" style={{ paddingTop: '6rem' }}>
            <div className="empty-icon">😕</div>
            <h2 className="empty-title">User not found</h2>
            <p className="empty-sub">ID #{id} doesn't exist or was deleted.</p>
            <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/')}>
              ← Back to list
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="page-wrapper">
        <div className="form-page">
          <h1 className="form-page-title">Edit User</h1>
          <p className="form-page-sub">
            Editing <strong>{user.firstName} {user.lastName}</strong> · @{user.username}
          </p>

          <div className="form-card">
            <UserForm
              initialData={user}
              onSubmit={handleSubmit}
              submitLabel="💾 Save Changes"
              isEdit
            />
          </div>
        </div>
      </div>
    </div>
  );
}
