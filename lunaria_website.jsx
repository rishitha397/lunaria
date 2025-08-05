import React from "react";
import { Button } from "@/components/ui/button";

export default function LunariaLandingPage() {
  return (
    <div className="min-h-screen bg-[#F5F0EB] text-[#3E2F2F] font-sans">
      <header className="p-6 text-center">
        <h1 className="text-4xl font-bold tracking-wide">Lunaria</h1>
        <p className="mt-2 text-sm italic text-[#6E4E4E]">
          Elegance in every thread
        </p>
      </header>

      <main className="px-6 md:px-20 py-10 grid gap-10">
        <section className="text-center">
          <h2 className="text-2xl font-semibold">Coming Soon</h2>
          <p className="mt-2 text-[#5C4A4A]">
            A solo-run clothing brand crafting elegant, soft dresses with love
            and honesty.
          </p>
        </section>

        <section className="text-center">
          <h3 className="text-xl font-medium mb-2">Stay in the Loop</h3>
          <p className="mb-4 text-[#5C4A4A]">
            Be the first to know when we launch. Follow our journey.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-[#A47148] text-white rounded-full px-6">
              Instagram
            </Button>
            <Button className="bg-[#6B4F4F] text-white rounded-full px-6">
              Contact Us
            </Button>
          </div>
        </section>

        <section className="bg-[#EFE7E2] p-6 rounded-xl max-w-xl mx-auto shadow">
          <h4 className="text-lg font-semibold mb-2 text-center">
            What We're Working On
          </h4>
          <ul className="list-disc list-inside text-left text-[#4F3D3D]">
            <li>Elegant frocks and dresses with a soft, aesthetic touch</li>
            <li>Raw materials sourced with care</li>
            <li>Completely handmade, solo-created by Rishitha</li>
            <li>Budget-conscious production with quality in mind</li>
            <li>Checkout system for easy online orders</li>
          </ul>
        </section>
      </main>

      <footer className="text-center text-xs text-[#6B4F4F] py-6">
        © 2025 Lunaria. Made with love by Rishitha.
      </footer>
    </div>
  );
}
