import { Github, Coins } from 'lucide-react'

function XIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="brand">
              <img src="/logo.png" alt="Solidus" />
              <span>SOLIDUS</span>
            </div>
            <p>
              The settlement layer for the autonomous economy. Built on Solana
              for the Colosseum Frontier 2026.
            </p>
          </div>

          <div className="footer-links">
            <a
              href="https://x.com/solidusfun"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="Solidus on X"
            >
              <XIcon />
            </a>
            <a
              href="https://github.com/solidusfun"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="Solidus on GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href="https://gmgn.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="Buy Coin"
            >
              <Coins size={16} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Solidus. Credibly neutral.</span>
          <span>v0.1.0 · built on Solana</span>
        </div>
      </div>
    </footer>
  )
}
