import { useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage('');

    const { error } = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
    } else if (isSignUp) {
      console.log('Signup successful! Showing message.');

      setSuccessMessage('Account created successfully! Welcome to Meal Rescue.');

      setTimeout(() => {
        navigate('/');
      }, 2500);
    } else {
      navigate('/');
    }
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', padding: '20px', maxWidth: '400px', margin: '0 auto' }}>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <img
          src="/Logo.png"
          alt="Meal Rescue Logo"
          style={{ width: '150px', height: 'auto', marginBottom: '10px' }}
        />
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '48px', color: 'var(--aubergine-900)', lineHeight: '1' }}>
          Meal<br />Rescue
        </h1>
      </div>

      {error && <p style={{ color: 'var(--berry-600)', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>{error}</p>}

      {successMessage && (
        <div
          role="status"
          style={{

            display: 'block',
            backgroundColor: '#fff9f2',
            color: '#3a1d4a',
            border: '2px solid #6b7a3a',
            padding: '15px',
            marginBottom: '20px',
            borderRadius: '15px',
            fontWeight: 'bold',
            textAlign: 'center'
          }}
        >
          ✓ {successMessage}
        </div>
      )}

      <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '15px', borderRadius: '15px', border: '1px solid var(--oat-300)', backgroundColor: 'var(--oat-50)', fontSize: '16px' }}
        />

        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '15px', paddingRight: '60px', borderRadius: '15px', border: '1px solid var(--oat-300)', backgroundColor: 'var(--oat-50)', fontSize: '16px' }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{ position: 'absolute', right: '15px', background: 'none', border: 'none', color: 'var(--aubergine-700)', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' }}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
          {isSignUp ? 'Sign Up' : 'Log In'}
        </button>
      </form>

      <div style={{ textAlign: 'center', margin: '20px 0', color: 'var(--aubergine-700)' }}>or</div>

      <button onClick={handleGoogleLogin} className="btn-secondary">
        Continue with Google
      </button>

      <p style={{ textAlign: 'center', marginTop: '30px', color: 'var(--aubergine-700)' }}>
        {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
        <span onClick={() => setIsSignUp(!isSignUp)} style={{ fontWeight: 'bold', cursor: 'pointer', color: 'var(--aubergine-900)', textDecoration: 'underline' }}>
          {isSignUp ? 'Log In' : 'Sign Up'}
        </span>
      </p>
    </div>
  );
}