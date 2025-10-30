import { A, useNavigate } from '@solidjs/router';
import { createSignal } from 'solid-js';

export default function Home() {
  const navigate = useNavigate();
  const [role, setRole] = createSignal<'client' | 'provider'>('client');

  const goCreate = () => {
    navigate('/school');
  };

  return (
    <section class="glow-card" style={{ padding: '28px', display: 'grid', gap: '16px' }}>
      <div style={{ display: 'grid', gap: '8px' }}>
        <h1 style={{ margin: 0, 'font-size': '40px', 'line-height': 1.05 }}>Welcome to the future</h1>
        <p style={{ margin: 0, 'font-size': '16px', color: 'var(--ink-soft)' }}>
          UniGlow — Exclusive boujee experiences for college life. Become a provider, or book as a client.
        </p>
      </div>

      <div class="shimmer" style={{ height: '140px', 'border-radius': '16px', background: 'linear-gradient(135deg, rgba(255,255,255,0.35), rgba(255,255,255,0.6))' }}></div>

      <div style={{ display: 'grid', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '10px', 'flex-wrap': 'wrap' }}>
          <button class="btn btn-primary" onClick={() => setRole('client')} aria-pressed={role() === 'client'}>
            I’m a Client
          </button>
          <button class="btn btn-ghost" onClick={() => setRole('provider')} aria-pressed={role() === 'provider'}>
            I’m a Provider
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px', 'flex-wrap': 'wrap' }}>
          <button class="btn btn-primary" onClick={goCreate}>
            Create account
          </button>
          <A href="/signin" class="btn btn-ghost">Sign in</A>
          <A href="/tutorial" class="btn btn-ghost">How UniGlow works</A>
        </div>
      </div>

      <small style={{ color: 'var(--ink-soft)' }}>
        Selected: <strong>{role()}</strong>
      </small>
    </section>
  );
}


