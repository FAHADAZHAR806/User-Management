import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../context/UserContext';
import ConfirmDialog from './ConfirmDialog';

function Avatar({ user }) {
  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();
  const [imgOk, setImgOk] = useState(!!user.image);

  if (imgOk && user.image) {
    return (
      <img
        src={user.image}
        alt={`${user.firstName} ${user.lastName}`}
        className="user-avatar"
        onError={() => setImgOk(false)}
      />
    );
  }
  return <div className="user-avatar-placeholder">{initials}</div>;
}

export default function UserCard({ user, style }) {
  const navigate = useNavigate();
  const { deleteUser } = useUsers();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting]       = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await deleteUser(user.id);
    setDeleting(false);
    setConfirmOpen(false);
  };

  return (
    <>
      <div className="card user-card fade-in" style={style}>
        <div className="user-card-top">
          <Avatar user={user} />
          <div>
            <div className="user-name">
              {user.firstName} {user.lastName}
            </div>
            <div className="user-username">@{user.username}</div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <span className="badge badge-role">{user.role ?? 'user'}</span>
          </div>
        </div>

        <div className="user-info-row">
          <div className="user-info-item">
            <span className="icon">✉</span>
            <span style={{ wordBreak: 'break-all' }}>{user.email}</span>
          </div>
          {user.phone && (
            <div className="user-info-item">
              <span className="icon">📞</span>
              <span>{user.phone}</span>
            </div>
          )}
          {user.company?.name && (
            <div className="user-info-item">
              <span className="icon">🏢</span>
              <span>{user.company.name}</span>
            </div>
          )}
          {user.address?.city && (
            <div className="user-info-item">
              <span className="icon">📍</span>
              <span>{user.address.city}, {user.address?.country ?? ''}</span>
            </div>
          )}
        </div>

        <div className="user-card-actions">
          <button
            className="btn btn-ghost btn-sm"
            style={{ flex: 1 }}
            onClick={() => navigate(`/edit/${user.id}`)}
          >
            ✏️ Edit
          </button>
          <button
            className="btn btn-danger btn-sm"
            style={{ flex: 1 }}
            onClick={() => setConfirmOpen(true)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {confirmOpen && (
        <ConfirmDialog
          title="Delete User"
          message={`Are you sure you want to delete ${user.firstName} ${user.lastName}? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setConfirmOpen(false)}
          loading={deleting}
        />
      )}
    </>
  );
}
