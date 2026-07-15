import { Mail, Phone, MapPin } from 'lucide-react';

/* ──────────────────────────── constants ──────────────────────────── */

const WHATSAPP_URL =
  'https://wa.me/5595999999999?text=Olá!%20Vim%20pelo%20site%20do%20Élcio%20Ajuda%20e%20gostaria%20de%20conversar%20com%20a%20equipe.';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quem é Élcio', href: '#quem-e-elcio' },
  { label: 'História', href: '#historia' },
  { label: 'Causas', href: '#causas' },
  { label: 'Roraima', href: '#roraima' },
  { label: 'Notícias', href: '#noticias' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
] as const;

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/elcioajuda',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com/elcioajuda',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@elcioajuda',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: 'X / Twitter',
    href: 'https://x.com/elcioajuda',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
] as const;

/* ──────────────────────────── component ──────────────────────────── */

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="relative overflow-hidden"
      style={{ backgroundColor: '#060d1b', color: '#f0f0f5' }}
    >
      {/* ── Dot-pattern background ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle, #f0f0f5 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* ── Decorative gradient glow ── */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[600px] -translate-x-1/2"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(26,79,212,0.10) 0%, transparent 70%)',
        }}
      />

      {/* ── Main content ── */}
      <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Column 1 – Brand */}
          <div className="flex flex-col gap-5">
            <a href="#inicio" className="inline-block" aria-label="Élcio Ajuda — Início">
              <span
                className="text-2xl font-extrabold tracking-wide"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                ÉLCIO{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #c9a84c, #d4a017)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  AJUDA
                </span>
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed" style={{ color: 'rgba(240,240,245,0.6)' }}>
              Construindo caminhos para Roraima com transparência, compromisso
              social e respeito ao povo roraimense.
            </p>

            {/* Social icons */}
            <ul className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(240,240,245,0.06)',
                      color: 'rgba(240,240,245,0.55)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(201,168,76,0.15)';
                      e.currentTarget.style.color = '#c9a84c';
                      e.currentTarget.style.boxShadow = '0 0 18px rgba(201,168,76,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(240,240,245,0.06)';
                      e.currentTarget.style.color = 'rgba(240,240,245,0.55)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 – Quick links */}
          <div>
            <h3
              className="mb-5 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: '#c9a84c' }}
            >
              Navegação
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(240,240,245,0.6)' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.6)')}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Contact */}
          <div>
            <h3
              className="mb-5 text-xs font-bold uppercase tracking-[0.2em]"
              style={{ color: '#c9a84c' }}
            >
              Contato
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: '#c9a84c' }} />
                <span className="text-sm leading-relaxed" style={{ color: 'rgba(240,240,245,0.6)' }}>
                  Boa Vista — Roraima, Brasil
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0" style={{ color: '#c9a84c' }} />
                <a
                  href="tel:+5595999999999"
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'rgba(240,240,245,0.6)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.6)')}
                >
                  (95) 9 9999-9999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0" style={{ color: '#c9a84c' }} />
                <a
                  href="mailto:contato@elcioajuda.com.br"
                  className="text-sm transition-colors duration-200"
                  style={{ color: 'rgba(240,240,245,0.6)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.6)')}
                >
                  contato@elcioajuda.com.br
                </a>
              </li>
            </ul>

            {/* WhatsApp CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-whatsapp-cta"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300"
              style={{
                backgroundColor: '#25D366',
                color: '#fff',
                boxShadow: '0 2px 14px rgba(37,211,102,0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 24px rgba(37,211,102,0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 14px rgba(37,211,102,0.3)';
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Fale pelo WhatsApp
            </a>
          </div>
        </div>

        {/* ── Divider ── */}
        <div
          className="my-8 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.25) 50%, transparent 100%)',
          }}
        />

        {/* ── Bottom bar ── */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs sm:flex-row" style={{ color: 'rgba(240,240,245,0.4)' }}>
          <p>© {year} Élcio Ajuda. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a
              href="/privacidade"
              className="transition-colors duration-200 hover:text-[#f0f0f5]"
              style={{ color: 'rgba(240,240,245,0.4)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.4)')}
            >
              Política de Privacidade
            </a>
            <span style={{ color: 'rgba(240,240,245,0.15)' }}>|</span>
            <a
              href="/termos"
              className="transition-colors duration-200 hover:text-[#f0f0f5]"
              style={{ color: 'rgba(240,240,245,0.4)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.4)')}
            >
              Termos de Uso
            </a>
            <span style={{ color: 'rgba(240,240,245,0.15)' }}>|</span>
            <a
              href="/acessibilidade"
              className="transition-colors duration-200 hover:text-[#f0f0f5]"
              style={{ color: 'rgba(240,240,245,0.4)' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#f0f0f5')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(240,240,245,0.4)')}
            >
              Acessibilidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
