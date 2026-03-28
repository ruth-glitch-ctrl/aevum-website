'use client'

import { usePanel, PanelId } from '@/lib/panelContext'

type LinkDef =
  | { label: string; href: string; panel?: never }
  | { label: string; panel: Exclude<PanelId, null>; href?: never }

const footerLinks: Record<string, LinkDef[]> = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Specs',    href: '#specs'    },
    { label: 'Design',   href: '#design'   },
    { label: 'Compare',  href: '#specs'    },
  ],
  Company: [
    { label: 'About',   panel: 'about'   },
    { label: 'Careers', panel: 'careers' },
    { label: 'Press',   panel: 'press'   },
    { label: 'Contact', panel: 'contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', panel: 'privacy' },
    { label: 'Terms of Use',   panel: 'terms'   },
    { label: 'Cookie Policy',  panel: 'cookies' },
  ],
}

export default function Footer() {
  const { openPanel } = usePanel()

  return (
    <footer className="bg-aevum-dark border-t border-white/[0.05] px-6 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-white font-semibold tracking-[0.25em] text-sm uppercase mb-4">
              AEVUM
            </p>
            <p className="text-sm text-white/35 leading-relaxed max-w-[180px]">
              The next generation of time, engineered for those who define tomorrow.
            </p>
          </div>

          {/* Link groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="text-[10px] tracking-[0.3em] text-white/30 uppercase mb-5">
                {group}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.panel ? (
                      <button
                        type="button"
                        onClick={() => openPanel(link.panel!)}
                        className="text-sm text-white/45 hover:text-white transition-colors duration-200 text-left"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-white/45 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/25">
          <p>© {new Date().getFullYear()} AEVUM Technology Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            <button
              type="button"
              onClick={() => openPanel('privacy')}
              className="hover:text-white/50 transition-colors"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => openPanel('terms')}
              className="hover:text-white/50 transition-colors"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => openPanel('cookies')}
              className="hover:text-white/50 transition-colors"
            >
              Cookies
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
