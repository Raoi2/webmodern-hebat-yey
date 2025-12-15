import Link from 'next/link';
import './globals.css';

export default function HomePage() {
  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Praktik 4 - Next.js Dasar</h1>
        <p className="subtitle">Belajar Next.js Dasar dengan App Router</p>
      </header>

      <main className="main">
        <section className="section">
          <h2 className="section-title">Langkah-langkah yang telah dilakukan:</h2>
          <ol className="steps-list">
            <li className="step-item">
              <strong>1. Membuat Project:</strong> npx create-next-app@latest
            </li>
            <li className="step-item">
              <strong>2. Menjalankan Development Server:</strong> npm run dev
            </li>
            <li className="step-item">
              <strong>3. Membuat Halaman:</strong> app/page.jsx
            </li>
          </ol>
        </section>

        <section className="section">
          <h2 className="section-title">Fitur Next.js yang Digunakan:</h2>
          <ul className="features-list">
            <li className="feature-item">✓ App Router (Next.js 13+)</li>
            <li className="feature-item">✓ Server Components secara default</li>
            <li className="feature-item">✓ Styling dengan CSS Modules</li>
            <li className="feature-item">✓ Fast Refresh untuk development</li>
          </ul>
        </section>

        <div className="actions">
          <Link href="/about" className="link-button">
            Halaman About →
          </Link>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="link-button secondary"
          >
            Dokumentasi Next.js
          </a>
        </div>
      </main>

      <footer className="footer">
        <p>Praktik 4 - Next.js Dasar | Dibuat dengan ❤️ menggunakan Next.js</p>
      </footer>
    </div>
  );
}