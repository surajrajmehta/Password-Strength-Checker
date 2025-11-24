import { useState, useEffect } from 'react'
import axios from 'axios'
import './PasswordChecker.css'

const PasswordChecker = () => {
  const [password, setPassword] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    const analyzePassword = async () => {
      if (password.length === 0) {
        setAnalysis(null)
        return
      }

      setLoading(true)
      try {
        const response = await axios.post('http://localhost:5000/api/analyze-password', {
          password
        })
        setAnalysis(response.data)
      } catch (error) {
        console.error('Error analyzing password:', error)
      } finally {
        setLoading(false)
      }
    }

    const debounceTimer = setTimeout(analyzePassword, 300)
    return () => clearTimeout(debounceTimer)
  }, [password])

  const getStrengthColor = (level) => {
    switch (level) {
      case 'Very Strong':
        return '#10b981'
      case 'Strong':
        return '#22c55e'
      case 'Moderate':
        return '#f59e0b'
      case 'Weak':
        return '#f97316'
      case 'Very Weak':
        return '#ef4444'
      default:
        return '#64748b'
    }
  }

  const getStrengthWidth = (score) => {
    return (score / 6) * 100
  }

  return (
    <div className="password-checker">
      <div className="checker-card">
        <div className="header">
          <h1 className="title">
            <span className="icon">🔒</span>
            Password Strength Analyzer
          </h1>
          <p className="subtitle">Check your password security in real-time</p>
        </div>

        <div className="input-section">
          <div className="input-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password..."
              className="password-input"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="toggle-visibility"
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Analyzing...</p>
          </div>
        )}

        {analysis && !loading && (
          <>
            <div className="strength-section">
              <div className="strength-header">
                <h2>Strength: <span style={{ color: getStrengthColor(analysis.strength.level) }}>
                  {analysis.strength.level}
                </span></h2>
                <div className="score-badge">
                  Score: {analysis.strength.score}/6
                </div>
              </div>
              <div className="strength-bar-container">
                <div
                  className="strength-bar"
                  style={{
                    width: `${getStrengthWidth(analysis.strength.score)}%`,
                    backgroundColor: getStrengthColor(analysis.strength.level)
                  }}
                />
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📏</div>
                <div className="stat-value">{analysis.strength.length}</div>
                <div className="stat-label">Characters</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🔢</div>
                <div className="stat-value">{analysis.strength.entropy}</div>
                <div className="stat-label">Entropy</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🎯</div>
                <div className="stat-value">{analysis.strength.variety}/4</div>
                <div className="stat-label">Variety</div>
              </div>
            </div>

            <div className="crack-time-section">
              <h2 className="section-title">⏱️ Time to Crack</h2>
              <div className="crack-time-display">
                <div className="primary-time">
                  <div className="time-value">{analysis.crackTime.display}</div>
                  <div className="time-label">Estimated (Offline Attack)</div>
                </div>
              </div>
              <div className="attack-scenarios">
                <div className="scenario">
                  <span className="scenario-label">🌐 Online Attack:</span>
                  <span className="scenario-time">{analysis.crackTime.estimates.online}</span>
                </div>
                <div className="scenario">
                  <span className="scenario-label">💻 Offline (Slow):</span>
                  <span className="scenario-time">{analysis.crackTime.estimates.offlineSlow}</span>
                </div>
                <div className="scenario">
                  <span className="scenario-label">⚡ Offline (Fast):</span>
                  <span className="scenario-time">{analysis.crackTime.estimates.offlineFast}</span>
                </div>
                <div className="scenario">
                  <span className="scenario-label">🤖 Botnet Attack:</span>
                  <span className="scenario-time">{analysis.crackTime.estimates.botnet}</span>
                </div>
                <div className="scenario">
                  <span className="scenario-label">🖥️ Supercomputer:</span>
                  <span className="scenario-time">{analysis.crackTime.estimates.supercomputer}</span>
                </div>
              </div>
            </div>

            <div className="feedback-section">
              <h2 className="section-title">💡 Recommendations</h2>
              <div className="feedback-list">
                {analysis.strength.feedback.map((item, index) => (
                  <div
                    key={index}
                    className={`feedback-item feedback-${item.type}`}
                  >
                    <span className="feedback-icon">
                      {item.type === 'positive' ? '✅' : item.type === 'warning' ? '⚠️' : '❌'}
                    </span>
                    <span>{item.message}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <div className="info-card">
                <h3>🔐 Security Tips</h3>
                <ul>
                  <li>Use at least 12 characters</li>
                  <li>Mix uppercase, lowercase, numbers, and symbols</li>
                  <li>Avoid common words and patterns</li>
                  <li>Don't reuse passwords across accounts</li>
                  <li>Consider using a password manager</li>
                </ul>
              </div>
            </div>
          </>
        )}

        {!analysis && !loading && password.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <p className="empty-text">Start typing to analyze your password strength</p>
            <div className="empty-hint">💡 Try different passwords to see real-time security analysis</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default PasswordChecker

