/** @type {import('next').NextConfig} */
const isDevelopment = process.env.NODE_ENV === 'development';
// Allow Cloudflare Turnstile and Vercel Analytics scripts and telemetry connections.
const scriptSources = [
  "'self'",
  "'unsafe-inline'",
  ...(isDevelopment ? ["'unsafe-eval'"] : []),
  'https://challenges.cloudflare.com',
  'https://va.vercel-scripts.com'
].join(' ');

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `default-src 'self'; script-src ${scriptSources}; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https://challenges.cloudflare.com; connect-src 'self' https://challenges.cloudflare.com https://va.vercel-scripts.com; frame-src https://challenges.cloudflare.com; child-src 'self' blob: https://challenges.cloudflare.com; worker-src 'self' blob: https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`
  },
  // HSTS: includeSubDomains enabled. Preload flag omitted until every subdomain is audited over HTTPS (Checklist #26).
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
];

const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 84],
    minimumCacheTTL: 31536000
  },
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: '/founders-buffet',
        destination: '/events',
        permanent: true
      },
      {
        source: '/events/founders-buffet',
        destination: '/events',
        permanent: true
      },
      {
        /*
          The FAQ is a section of How it works, not a page of its own. /faq
          still resolves so the footer link, any bookmark and the review
          sheet's "open /faq" check all land on the questions.
        */
        source: '/faq',
        destination: '/how-it-works#faq',
        permanent: true
      },
      {
        source: '/apply/start',
        has: [{ type: 'query', key: 'path', value: 'community' }],
        destination: '/contact?topic=partner',
        permanent: true
      },
      {
        /*
          Partner enquiries had two front doors: the footer and contact page
          both send people to /contact?topic=partner, while this form still
          loaded on its own with nothing linking to it. Two routes split the
          same leads across two places, so this one now joins the other.
          Review Notes #20.
        */
        source: '/apply/start',
        has: [{ type: 'query', key: 'path', value: 'partner' }],
        destination: '/contact?topic=partner',
        permanent: true
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.ighodalolabs.com' }],
        destination: 'https://ighodalolabs.com/:path*',
        permanent: true
      },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'ighodalo-labs.vercel.app' }],
        destination: 'https://ighodalolabs.com/:path*',
        permanent: true
      }
      /*
        A second Vercel project used to serve a full copy of the site at
        ighodalo.vercel.app. It was deleted on 12 Oct 2026 and that host now
        returns 404, so it needs no rule here. If a project with that name
        ever comes back, add a host rule for it alongside the one above.
      */
    ];
  }
};

export default nextConfig;
