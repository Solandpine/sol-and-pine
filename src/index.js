export default {
  async fetch(request, env) {
    // Always serve static assets from the repository root
    return env.ASSETS.fetch(request);
  }
};
