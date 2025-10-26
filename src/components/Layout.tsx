import React from "react";
import Navbar from "@/components/Navbar"; // adjust path if needed

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-gray-50 text-gray-900">
      {/* Absolute Navbar */}
      <header className="absolute top-0 left-0 w-full z-50">
        <Navbar />
      </header>

      {/* Main content area */}
      <main className="grow pt-20 pb-20">
        <div className="max-w-6xl mx-auto w-full px-4 md:px-8">{children}</div>
      </main>

      {/* Absolute Footer */}
      <footer className="absolute bottom-0 left-0 w-full bg-blue-700 text-white py-4 text-center z-40">
        <p>
          &copy; {new Date().getFullYear()} TicketApp — Built with React +
          Tailwind
        </p>
      </footer>
    </div>
  );
}
