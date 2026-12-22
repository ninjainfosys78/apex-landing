// Settings for the `site-kit` commands.
export default {
  site: 'https://apexsiren.com',
  // Old address -> new one. `site-kit redirects` writes these to public/_redirects.
  redirects: {
    exact: new Map([
      ['/blog/page/2', '/blog'],
      ['/blog/sop-apex-troubleshooting', '/blog/apex-troubleshooting'],
      ['/blog/sop-cleaning-and-care-apex', '/blog/apex-cleaning-and-care'],
      ['/blog/sop-daily-use-apex', '/blog/apex-daily-checks'],
      ['/blog/sop-installing-apex', '/blog/installing-apex'],
    ]),
  },
};
