import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PasswordInput from '../components/PasswordInput';
import {
  validateUsername,
  validateEmail,
  validateRequired,
  validatePhone,
  getPasswordScore,
} from '../utils/validators';

const INITIAL = {
  firstName: '', lastName: '',  username: '', email: '',
  password:  '', phone:     '', age:      '', gender: '',
  role:      'user',
  'company.name':    '',
  'address.city':    '',
  'address.country': '',
};

function flattenUser(user) {
  return {
    firstName:          user.firstName       ?? '',
    lastName:           user.lastName        ?? '',
    username:           user.username        ?? '',
    email:              user.email           ?? '',
    password:           user.password        ?? '',
    phone:              user.phone           ?? '',
    age:                user.age?.toString() ?? '',
    gender:             user.gender          ?? '',
    role:               user.role            ?? 'user',
    'company.name':     user.company?.name   ?? '',
    'address.city':     user.address?.city   ?? '',
    'address.country':  user.address?.country ?? '',
  };
}

export default function UserForm({ initialData, onSubmit, submitLabel = 'Save', isEdit = false }) {
  const navigate = useNavigate();
  const [form, setForm]       = useState(initialData ? flattenUser(initialData) : INITIAL);
  const [errors, setErrors]   = useState({});
  const [submitting, setSub]  = useState(false);
  const [showPass, setShowPass] = useState(!isEdit);

  const set = (name, value) => {
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: '' }));
  };

  const validate = () => {
    const e = {};

    e.firstName = validateRequired(form.firstName, 'First name');
    e.lastName  = validateRequired(form.lastName,  'Last name');
    e.username  = validateUsername(form.username);
    e.email     = validateEmail(form.email);
    e.phone     = validatePhone(form.phone);

    if (!isEdit || showPass) {
      if (!form.password && !isEdit) e.password = 'Password is required.';
      else if (form.password && getPasswordScore(form.password) < 3) {
        e.password = 'Password is too weak. Try adding uppercase, numbers or symbols.';
      }
    }

    if (form.age && (isNaN(+form.age) || +form.age < 1 || +form.age > 120)) {
      e.age = 'Enter a valid age (1–120).';
    }

    Object.keys(e).forEach(k => { if (!e[k]) delete e[k]; });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    if (!validate()) return;

    setSub(true);

    // Build payload (DummyJSON expects flat fields)
    const payload = {
      firstName: form.firstName,
      lastName:  form.lastName,
      username:  form.username,
      email:     form.email,
      phone:     form.phone || undefined,
      age:       form.age ? +form.age : undefined,
      gender:    form.gender || undefined,
      role:      form.role,
      company:   { name: form['company.name'] },
      address:   { city: form['address.city'], country: form['address.country'] },
    };
    if (!isEdit || showPass) payload.password = form.password;

    const result = await onSubmit(payload);
    setSub(false);
    if (result) navigate('/');
  };

  const field = (name, label, placeholder = '', type = 'text', required = false) => (
    <div className="form-group">
      <label className="form-label" htmlFor={name}>
        {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`form-input${errors[name] ? ' error' : ''}`}
        value={form[name]}
        onChange={e => set(name, e.target.value)}
        placeholder={placeholder}
      />
      {errors[name] && <p className="form-error">⚠ {errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">

        {/* ── Personal ── */}
        <div className="form-section-title">Personal Info</div>

        {field('firstName', 'First Name', 'John', 'text', true)}
        {field('lastName',  'Last Name',  'Doe',  'text', true)}
        {field('age',       'Age',        '25',   'number')}
        <div className="form-group">
          <label className="form-label" htmlFor="gender">Gender</label>
          <select
            id="gender"
            className="form-select"
            value={form.gender}
            onChange={e => set('gender', e.target.value)}
          >
            <option value="">— Select —</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* ── Account ── */}
        <div className="form-section-title">Account</div>

        {/* Username with criteria hint */}
        <div className="form-group">
          <label className="form-label" htmlFor="username">
            Username <span style={{ color: 'var(--danger)' }}>*</span>
          </label>
          <input
            id="username"
            name="username"
            type="text"
            className={`form-input${errors.username ? ' error' : ''}`}
            value={form.username}
            onChange={e => set('username', e.target.value)}
            placeholder="JohnDoe_42"
          />
          {errors.username && <p className="form-error">⚠ {errors.username}</p>}
          {!errors.username && (
            <ul style={{ marginTop: '0.4rem', paddingLeft: '1rem' }}>
              {[
                { ok: form.username.length >= 4 && form.username.length <= 20, text: '4–20 characters' },
                { ok: /[A-Z]/.test(form.username), text: 'At least one uppercase letter' },
                { ok: !/\s/.test(form.username) && form.username.length > 0, text: 'No spaces' },
                { ok: /^[A-Za-z0-9_]*$/.test(form.username) && form.username.length > 0, text: 'Letters, numbers & underscores only' },
              ].map(({ ok, text }) => (
                <li
                  key={text}
                  style={{
                    fontSize: '0.75rem',
                    color: ok ? 'var(--success)' : 'var(--text-muted)',
                    transition: 'color .2s',
                    listStyle: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    marginBottom: '0.15rem',
                  }}
                >
                  <span>{ok ? '✓' : '○'}</span> {text}
                </li>
              ))}
            </ul>
          )}
        </div>

        {field('email', 'Email', 'john@example.com', 'email', true)}

        <div className="form-group">
          <label className="form-label" htmlFor="role">Role</label>
          <select
            id="role"
            className="form-select"
            value={form.role}
            onChange={e => set('role', e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
          </select>
        </div>

        {/* Password (optional for edit) */}
        {isEdit && (
          <div className="form-full" style={{ marginBottom: '0.25rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <input
                type="checkbox"
                checked={showPass}
                onChange={e => setShowPass(e.target.checked)}
                style={{ accentColor: 'var(--accent)', width: '16px', height: '16px' }}
              />
              Change password
            </label>
          </div>
        )}

        {(!isEdit || showPass) && (
          <div className="form-full">
            <PasswordInput
              name="password"
              label="Password"
              value={form.password}
              onChange={e => set('password', e.target.value)}
              error={errors.password}
              required={!isEdit}
            />
          </div>
        )}

        {/* ── Contact ── */}
        <div className="form-section-title">Contact & Company</div>

        {field('phone', 'Phone', '+1 555 0100')}
        {field('company.name', 'Company', 'Acme Corp')}
        {field('address.city', 'City', 'New York')}
        {field('address.country', 'Country', 'US')}

        {/* ── Actions ── */}
        <div className="form-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate('/')}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? <><span className="spinner-sm" /> Saving…</> : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}
