import { Inter, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';
import type { AppProps } from 'next/app';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

function App({ Component, pageProps }: AppProps) {
  return (
    <main className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <Component {...pageProps} />
    </main>
  );
}

export default App;