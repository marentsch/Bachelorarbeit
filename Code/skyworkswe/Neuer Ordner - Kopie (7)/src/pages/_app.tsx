import { AppProps } from 'next/app';
import Link from 'next/link';
import '../styles/globals.css';

function MyApp({ Component, pageProps }: AppProps) {
    return (
        <div>
            <nav className="bg-blue-500 p-4">
                <ul className="flex space-x-4">
                    <li>
                        <Link href="/">
                            <a className="text-white">Dashboard</a>
                        </Link>
                    </li>
                    <li>
                        <Link href="/customers">
                            <a className="text-white">Kunden</a>
                        </Link>
                    </li>
                </ul>
            </nav>
            <main className="p-4">
                <Component {...pageProps} />
            </main>
        </div>
    );
}

export default MyApp;