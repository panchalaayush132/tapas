import { Html, Head, Main, NextScript } from 'next/document'

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('tdl-theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`

export default function Document() {
    return (
        <Html lang="en-IN" suppressHydrationWarning>
            <Head>
                <link rel="manifest" href="/site.webmanifest" />
                <link rel="apple-touch-icon" href="/logo.png" />
                <meta name="theme-color" content="#f8f8f6" media="(prefers-color-scheme: light)" />
                <meta name="theme-color" content="#0a0a0b" media="(prefers-color-scheme: dark)" />
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
