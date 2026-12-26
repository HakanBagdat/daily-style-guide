// vercel.json içindeki ülke yönlendirmesinin Cloudflare karşılığı.
const GERMAN_SPEAKING = ['DE', 'AT', 'CH'];

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/') return env.ASSETS.fetch(request);

    const country = request.cf?.country;
    const lang = country === 'TR' ? 'tr' : GERMAN_SPEAKING.includes(country) ? 'de' : 'en';
    url.pathname = `/${lang}/`;

    return new Response(null, {
      status: 307,
      headers: { Location: url.href, 'Cache-Control': 'no-store' },
    });
  },
};
