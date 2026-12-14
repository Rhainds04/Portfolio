import { ScrollViewStyleReset } from 'expo-router/html';
import { type PropsWithChildren } from 'react';

// The HTML around every page of the website (web only).
// Once the site is online, put its address here so link previews (Discord, Instagram...)
// can find the preview image. Example: 'https://rhino.vercel.app'
const SITE_URL = '';

const TITLE = "Rhino's Portfolio";
const DESCRIPTION =
  'Projects, games and pixel art by Rhino, software engineering student at ÉTS in Montréal.';

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />

        <meta name="description" content={DESCRIPTION} />
        {/* black browser bars on phones instead of white */}
        <meta name="theme-color" content="#000000" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Link previews (Discord, Instagram, iMessage, LinkedIn...) */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={TITLE} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={SITE_URL + '/og-image.png'} />
        <meta name="twitter:card" content="summary_large_image" />

        <ScrollViewStyleReset />
        {/* black background right away (no white flash while the page loads) */}
        <style dangerouslySetInnerHTML={{ __html: 'html, body { background-color: #000; }' }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
