import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>ホーム</h1>
      <p>ここはホームページです。</p>
    </div>
  );
}
function Profile() {
  return (
    <div>
      <h1>プロフィール</h1>
      <p>ここはプロフィールページです。</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>お問い合わせ</h1>
      <p>ここはお問い合わせページです。</p>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h1>404 Not Found</h1>
      <p>ページが見つかりませんでした。</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <header style={styles.header}>
        <div style={styles.logo}>MyApp</div>

        <nav style={styles.nav}>
          <Link style={styles.link} to="/">🏠 ホーム</Link>
          <Link style={styles.link} to="/profile">👤 プロフィール</Link>
          <Link style={styles.link} to="/contact">✉️ お問い合わせ</Link>
        </nav>
    </header>

      <main style={styles.main}>
        <div style={styles.card}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}

const styles = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '64px',
    backgroundColor: '#4f46e5',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    boxSizing: 'border-box',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
  },

  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
  },

  nav: {
    display: 'flex',
    gap: '12px',
  },

  link: {
    color: 'white',
    textDecoration: 'none',
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    padding: '8px 14px',
    borderRadius: '20px',
    fontSize: '14px',
  },

  main: {
    minHeight: '100vh',
    backgroundColor: '#f3f4f6',
    paddingTop: '100px',
    paddingLeft: '24px',
    paddingRight: '24px',
    boxSizing: 'border-box',
  },

  card: {
    maxWidth: '720px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
    textAlign: 'center',
  },
};

export default App;