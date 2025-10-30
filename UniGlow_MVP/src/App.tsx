import { Route, Routes, A, useNavigate } from '@solidjs/router';
import Home from './routes/Home';
import SignIn from './routes/SignIn';
import SchoolInfo from './routes/SchoolInfo';
import Tutorial from './routes/Tutorial';

export default function App() {
  return (
    <div class="container">
      <header style={{ display: 'flex', 'justify-content': 'space-between', 'align-items': 'center', gap: '16px', 'margin-bottom': '18px' }}>
        <div class="brand">
          <span class="brand-badge"></span>
          <A href="/" style={{ 'font-size': '20px' }}>UniGlow</A>
        </div>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <A href="/" end>Home</A>
          <A href="/school">School</A>
          <A href="/tutorial">Tutorial</A>
          <A href="/signin">Sign in</A>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" component={Home} />
          <Route path="/signin" component={SignIn} />
          <Route path="/school" component={SchoolInfo} />
          <Route path="/tutorial" component={Tutorial} />
        </Routes>
      </main>
    </div>
  );
}


