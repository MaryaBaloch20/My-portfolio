import { useEffect, useState } from 'react'
import { imageUrl, links, portrait } from '../data'
import { onLinkClick } from '../router'
import { CloseIcon, LinkedInIcon, MenuIcon, SparkleIcon, WhatsAppIcon, XIcon } from './Icons'

const NAME = 'Marya Baloch'

function Logo() {
  return (
    <a href="/" className="logo" onClick={onLinkClick} aria-label="Marya Baloch">
      <img className="logo-avatar" src={imageUrl(portrait, 128)} alt="" width={32} height={32} />
      <span className="logo-name" aria-hidden="true">
        {NAME.split('').map((ch, i) => (
          <span key={i} className="logo-letter" style={{ animationDelay: `${120 + i * 55}ms` }}>
            {ch === ' ' ? '\u00a0' : ch}
          </span>
        ))}
      </span>
    </a>
  )
}

const socials = [
  { href: links.x, label: 'X', Icon: XIcon, size: 20 },
  { href: links.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, size: 22 },
  { href: links.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon, size: 22 },
  { href: links.upwork, label: 'Upwork', Icon: SparkleIcon, size: 24 },
]

export default function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [path])

  return (
    <header className="header">
      <div className="header-left">
        <Logo />
        <button
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      <div className="header-right">
        <nav className="nav">
          <a href="/" onClick={onLinkClick} className={path === '/' ? 'active' : ''}>
            Work
          </a>
          <a href="/case-studies" onClick={onLinkClick} className={path.startsWith('/case-studies') ? 'active' : ''}>
            Case studies
          </a>
          <a href="/about" onClick={onLinkClick} className={path === '/about' ? 'active' : ''}>
            About
          </a>
        </nav>
        <div className="socials">
          {socials.map(({ href, label, Icon, size }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
              <span className="icon-outline">
                <Icon size={size} />
              </span>
              <span className="icon-filled">
                <Icon size={size} filled />
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        <a href="/" onClick={onLinkClick} tabIndex={open ? 0 : -1}>
          Work
        </a>
        <a href="/case-studies" onClick={onLinkClick} tabIndex={open ? 0 : -1}>
          Case studies
        </a>
        <a href="/about" onClick={onLinkClick} tabIndex={open ? 0 : -1}>
          About
        </a>
      </div>
    </header>
  )
}
