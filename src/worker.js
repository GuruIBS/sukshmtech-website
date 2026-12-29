const APEX_HOST = 'sukshmsoft.com';
const CANONICAL_HOST = 'www.sukshmsoft.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === APEX_HOST) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
