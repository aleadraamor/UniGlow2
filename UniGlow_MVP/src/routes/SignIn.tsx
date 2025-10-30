import { A } from '@solidjs/router';

export default function SignIn() {
  return (
    <section class="glow-card" style={{ padding: '28px', display: 'grid', gap: '16px', 'max-width': '520px' }}>
      <h2 style={{ margin: 0 }}>Sign in</h2>
      <form onSubmit={(e) => { e.preventDefault(); alert('MVP sign-in'); }}>
        <label for="email">Email</label>
        <input id="email" type="email" placeholder="you@school.edu" required />
        <label for="password">Password</label>
        <input id="password" type="password" placeholder="••••••••" required />
        <button class="btn btn-primary" type="submit">Continue</button>
      </form>
      <small>
        No account? <A href="/">Create one</A>
      </small>
    </section>
  );
}


