// Short links and the "no link called x" page. The live site answers these from
// an edge function (the x-anypath: edge header), not from static files, so the
// rebuild keeps them here rather than pretending they are static.
const LINKS = {
  '/aakash': 'https://aakashkamdi.com',
  '/aakashig': 'https://www.instagram.com/dotslashaakash/',
  '/birthdays': 'https://peakpune.com/birthdays',
  '/metro': 'https://peakpune.com/PuneMetroguide/',
  '/pune': 'https://peakpune.com',
  '/runners': 'https://punerunners.com',
};

// Pages that exist as files. /ak, /archive and the archive entries are served
// through the rewrites in vercel.json.
const PAGES = new Set([
  '/',
  '/ak',
  '/archive',
 '/iosapps',
  '/archive/apla-pune-marathon',
  '/archive/bajaj-pune-half-marathon',
  '/archive/cme-soldierathon-pune',
  '/archive/ekal-run-pune',
  '/archive/first-marathon-1918',
  '/archive/lokmat-maha-marathon-pune',
  '/archive/pune-international-marathon',
]);

// Only single-segment paths reach the handler on the live site: /foo/bar and
// anything ending in a slash fall through to the platform 404 instead.
export const config = { matcher: '/:path' };

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export default function middleware(request) {
  const { pathname } = new URL(request.url);
  if (LINKS[pathname]) {
    return new Response('Redirecting...\n', {
      status: 302,
      headers: {
        location: LINKS[pathname],
        'cache-control': 'no-store',
        'content-type': 'text/plain',
        'x-anypath': 'edge',
      },
    });
  }
  if (PAGES.has(pathname)) return;
  const name = esc(decodeURIComponent(pathname.slice(1)));
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not found</title><body style="font:17px/1.6 system-ui;max-width:33rem;margin:0 auto;padding:18vh 1.25rem"><p>No link called <strong>${name}</strong>.</p><p><a href="/">Back to the index</a></p></body>`,
    { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } },
  );
}
