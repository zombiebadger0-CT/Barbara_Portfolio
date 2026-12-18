// Shared by the referral pages (src/pages/hi.js and src/pages/hello.js).
// A referral page looks exactly like the home page. Its only job is to give
// a link its own address, so analytics can tell which link a visitor used.
//
// Search engines are asked not to list these pages (noindex), because they
// would be duplicates of the home page. They're also left out of the
// sitemap and site search (see docusaurus.config.js).
import Head from '@docusaurus/Head';
import Home from '@site/src/pages/index';

export default function ReferralPage() {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <Home />
    </>
  );
}
