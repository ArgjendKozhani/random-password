
import { useState } from "react";

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.?";
const ALL_CHARS = UPPERCASE + LOWERCASE + NUMBERS + SYMBOLS;

function getStrength(password) {
  let score = 0;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (password.length >= 16) score++;
  if (score <= 2) return { label: "Weak", level: 1 };
  if (score === 3) return { label: "Fair", level: 2 };
  if (score === 4) return { label: "Strong", level: 3 };
  return { label: "Very Strong", level: 4 };
}

function generateSecurePassword(length) {
  const result = [];
  while (result.length < length) {
    const [byte] = crypto.getRandomValues(new Uint8Array(1));
    const max = Math.floor(256 / ALL_CHARS.length) * ALL_CHARS.length;
    if (byte < max) result.push(ALL_CHARS[byte % ALL_CHARS.length]);
  }
  return result.join("");
}

function Password() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [copied, setCopied] = useState(false);

  function handleGenerate() {
    setPassword(generateSecurePassword(length));
    setCopied(false);
  }

  async function handleCopy() {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const strength = password ? getStrength(password) : null;

  return (
    <div className="wrapper">
      <h1 className="title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="title-icon">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        Password Generator
      </h1>

      <div className="card">
        <div className="output-row">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Click Generate"
          />
          <button
            className="copy-btn"
            onClick={handleCopy}
            disabled={!password}
            aria-label="Copy password"
            title={copied ? "Copied!" : "Copy to clipboard"}
          >
            {copied ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>

        {strength && (
          <div className="strength-row">
            <div className="strength-track">
              <div className={`strength-fill level-${strength.level}`} />
            </div>
            <span className={`strength-label level-${strength.level}`}>
              {strength.label}
            </span>
          </div>
        )}

        <div className="length-control">
          <label>
            <span>Length</span>
            <span className="length-value">{length}</span>
          </label>
          <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <button className="generate-btn" onClick={handleGenerate}>
          Generate Password
        </button>

        {copied && <p className="copied-msg">Copied to clipboard!</p>}
      </div>
    </div>
  );
}

export default Password;