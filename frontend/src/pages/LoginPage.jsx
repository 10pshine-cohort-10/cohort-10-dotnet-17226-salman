import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/useAuth'
import { FormField } from '../components/FormField'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Coming from sign-up: show "account created" and fill in their email
  const notice = location.state?.notice
  const [form, setForm] = useState({ email: location.state?.email ?? '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      await login(form.email.trim(), form.password)
      // Back to the exact page they tried to open (path, ?filters and #section), or the dashboard
      const from = location.state?.from
      const destination = from ? { pathname: from.pathname, search: from.search, hash: from.hash } : '/'
      void navigate(destination, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <h1>Log in</h1>

                {error && <p className="alert alert-error">{error}</p>}
        {notice && !error && <p className="alert alert-success">{notice}</p>}

        <FormField id="email" label="Email" type="email" autoComplete="email"
          value={form.email} onChange={handleChange} required />
        <FormField id="password" label="Password" type="password" autoComplete="current-password"
          value={form.password} onChange={handleChange} required />

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>

        <p className="auth-switch">
          No account? <Link to="/register">Sign up</Link>
        </p>
      </form>
    </div>
  )
}