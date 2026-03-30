import { useState } from 'react';
import {
  PASSWORD_RULES,
  getPasswordScore,
  getStrengthLabel,
} from '../utils/validators';

export default function PasswordInput({
  value,
  onChange,
  error,
  showStrength = true,
  label = 'Password',
  name = 'password',
  required = false,
}) {
  const [visible, setVisible] = useState(false);
  const score = getPasswordScore(value || '');
  const strength = getStrengthLabel(score);
  const hasValue = (value || '').length > 0;

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={name}>
        {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
      </label>

      <div className="password-wrapper">
        <input
          id={name}
          name={name}
          type={visible ? 'text' : 'password'}
          className={`form-input${error ? ' error' : ''}`}
          value={value || ''}
          onChange={onChange}
          placeholder="Enter password…"
          autoComplete="new-password"
        />
        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible(v => !v)}
          tabIndex={-1}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? '🙈' : '👁️'}
        </button>
      </div>

      {error && <p className="form-error">⚠ {error}</p>}

      {showStrength && hasValue && (
        <div style={{ marginTop: '0.5rem' }}>
          {/* Strength bar */}
          <div className="strength-bar-track">
            <div
              className="strength-bar-fill"
              style={{ width: strength.width, background: strength.color }}
            />
          </div>

          {/* Strength label */}
          <p className="strength-label" style={{ color: strength.color }}>
            {strength.label}
          </p>

          {/* Criteria checklist */}
          <div className="strength-criteria">
            {PASSWORD_RULES.map(rule => (
              <div
                key={rule.id}
                className={`criteria-item${rule.test(value) ? ' met' : ''}`}
              >
                <span className="dot" />
                {rule.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
