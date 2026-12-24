// Mintlify runs this file on every page, and serves the site at its own two
// addresses as well as at docs.uniac.ai. A visitor or crawler that arrives at
// one of those goes to the same page on docs.uniac.ai.
if (['uniac.mintlify.app', 'uniac.mintlify.site'].includes(location.hostname)) {
  location.replace(
    `https://docs.uniac.ai${location.pathname}${location.search}${location.hash}`
  );
}
