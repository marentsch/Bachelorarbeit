import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html>
            <head>
                <title>Kundenverwaltung</title>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body>
                <nav className="bg-blue-500 p-4">
                    <div className="container mx-auto flex justify-between items-center">
                        <Link href="/" className="text-white font-bold text-2xl">Kundenverwaltung</Link>
                        <div>
                            <Link href="/" className="text-white mr-4">Dashboard</Link>
                            <Link href="/customers" className="text-white">Kunden</Link>
                        </div>
                    </div>
                </nav>
                <main className="container mx-auto p-4">
                    {children}
                </main>
            </body>
        </html>
    );
}