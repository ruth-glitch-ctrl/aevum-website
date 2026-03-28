import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// ─────────────────────────────────────────────────────────────────────────────
// Rate limiting store  (in-memory, resets on Edge cold-start)
// Limits: 120 req/min for pages, 20 req/min for API routes
// ─────────────────────────────────────────────────────────────────────────────
const rateStore = new Map<string, { count: number; reset: number }>()
const WINDOW_MS   = 60_000
const LIMIT_PAGE  = 120
const LIMIT_API   = 20

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    'unknown'
  )
}

function rateCheck(key: string, limit: number): boolean {
  const now = Date.now()
  const rec = rateStore.get(key)
  if (!rec || now > rec.reset) {
    rateStore.set(key, { count: 1, reset: now + WINDOW_MS })
    return true
  }
  if (rec.count >= limit) return false
  rec.count++
  return true
}

// ─────────────────────────────────────────────────────────────────────────────
// Suspicious bot / scanner patterns
// ─────────────────────────────────────────────────────────────────────────────
const BAD_UA_PATTERNS = [
  /sqlmap/i, /nikto/i, /nmap/i, /masscan/i, /zgrab/i,
  /python-requests\/[01]\./i,  // very old python-requests bots
  /go-http-client\/1\./i,      // raw Go scraper fingerprint
  /curl\/[67]\.0\./i,          // bare curl with old versions
  /wget\//i,
  /scrapy/i, /semrush/i, /ahrefs/i, /mj12bot/i, /dotbot/i,
]

function isBadBot(ua: string | null): boolean {
  if (!ua) return true  // no UA is a red flag for automated requests
  return BAD_UA_PATTERNS.some((p) => p.test(ua))
}

// ─────────────────────────────────────────────────────────────────────────────
// Content Security Policy
// ─────────────────────────────────────────────────────────────────────────────
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://client.crisp.chat",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://client.crisp.chat",
  "font-src 'self' data: https://fonts.gstatic.com https://client.crisp.chat",
  "img-src 'self' data: blob: https://client.crisp.chat https://image.crisp.chat https://storage.crisp.chat",
  "connect-src 'self' wss://client.relay.crisp.chat https://client.crisp.chat https://storage.crisp.chat",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "worker-src blob: 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join('; ')

// ─────────────────────────────────────────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────────────────────────────────────────
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const ip = getClientIp(request)
  const ua = request.headers.get('user-agent')
  const isApi = pathname.startsWith('/api/')

  // ── Bot protection (skip for known good crawlers) ────────────────────────
  const isGoodBot = /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebot|ia_archiver/i.test(ua ?? '')
  if (!isGoodBot && isBadBot(ua)) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  // ── Rate limiting ────────────────────────────────────────────────────────
  const limit  = isApi ? LIMIT_API : LIMIT_PAGE
  const key    = `${ip}:${isApi ? 'api' : 'page'}`
  if (!rateCheck(key, limit)) {
    return new NextResponse('Too Many Requests', {
      status: 429,
      headers: {
        'Retry-After':  '60',
        'Content-Type': 'text/plain',
      },
    })
  }

  // ── Block common attack paths ────────────────────────────────────────────
  const blockedPaths = [
    /\/wp-admin/i, /\/wp-login/i, /\.php$/i, /\/xmlrpc/i,
    /\/\.env/i, /\/\.git/i, /\/config\./i, /\/admin/i,
    /\/phpmyadmin/i, /\/cgi-bin/i, /\/shell/i,
  ]
  if (blockedPaths.some((r) => r.test(pathname))) {
    return new NextResponse('Not Found', { status: 404 })
  }

  // ── Apply security headers ────────────────────────────────────────────────
  const res = NextResponse.next()

  res.headers.set('Content-Security-Policy',           CSP)
  res.headers.set('X-Content-Type-Options',            'nosniff')
  res.headers.set('X-Frame-Options',                   'DENY')
  res.headers.set('X-XSS-Protection',                  '0')          // disabled — CSP handles it
  res.headers.set('Referrer-Policy',                   'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy',                'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()')
  res.headers.set('Strict-Transport-Security',         'max-age=63072000; includeSubDomains; preload')
  res.headers.set('Cross-Origin-Opener-Policy',        'same-origin')
  res.headers.set('Cross-Origin-Resource-Policy',      'same-origin')
  res.headers.set('Cross-Origin-Embedder-Policy',      'require-corp')
  res.headers.set('X-DNS-Prefetch-Control',            'off')
  res.headers.set('X-Download-Options',                'noopen')
  res.headers.set('X-Permitted-Cross-Domain-Policies', 'none')

  // CORS — restrict API to same origin
  if (isApi) {
    const origin = request.headers.get('origin')
    const host   = request.headers.get('host') ?? ''
    if (origin && !origin.includes(host)) {
      return new NextResponse('Forbidden', { status: 403 })
    }
    res.headers.set('Access-Control-Allow-Origin',  `https://${host}`)
    res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    res.headers.set('Access-Control-Max-Age',       '86400')
  }

  return res
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.svg$|.*\\.ico$|.*\\.webp$).*)',
  ],
}
