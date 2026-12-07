import "../styles/globals.css";
import { AppRouter } from "next/app";

import { ClientComponent } from "@vercel/next-themes";
import "../styles/app.css";

function MyApp({ Component, pageProps }: { Component: React.ComponentType, pageProps: any }) {
  return (
    <ClientComponent>
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-white p-4 shadow fixed top-0 left-0 z-50 w-full">
          <div className="max-w-xl mx-auto px-4 flex flex-col items-center justify-between gap-2">
            <div>
              <a href="/" className="font-bold text-3xl text-gray-900">🏠 Start</a>
            </div>
            <div>
              <nav className="flex items-center space-x-2">
                <span>Dashboard</span>
                <span>|</span>
                <span>Customers</span>
              </nav>
            </div>
            <div>
              <span>Current Customer: {typeof pageProps.customer !== "undefined" ? pageProps.customer?.vorname + " " + pageProps.customer?.nachname : ""}</span>
            </div>
          </div>
        </nav>
        <main className="p-8">{Component(props=pageProps)}</main>
      </div>
    </ClientComponent>
  );
}

export default MyApp;