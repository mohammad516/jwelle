"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center px-4 py-16">
        <p className="text-muted-foreground text-center">
          New account registration is currently disabled.
        </p>
      </main>
      <Footer />
    </div>
  );
}

