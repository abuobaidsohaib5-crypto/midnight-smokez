"use client";

import { useState } from "react";

export default function Home() {
  const [verified, setVerified] = useState(false);


  return (
    <>
      {!verified && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl">
          <div className="w-full max-w-md rounded-3xl border border-yellow-500/20 bg-zinc-950 p-10 text-center">
            <h2 className="mb-4 text-4xl font-bold text-yellow-500">
              MIDNIGHT
            </h2>

            <p className="mb-8 text-zinc-400">
              You must be 21 years or older to enter.
            </p>

            <button
              onClick={() => setVerified(true)}
              className="rounded-full bg-yellow-500 px-8 py-3 font-bold text-black hover:bg-yellow-400 transition"
            >
              ENTER
            </button>
          </div>
        </div>
      )}

      <main className="min-h-screen bg-black text-white overflow-hidden">

        {/* Background Glow */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[180px]" />
          <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[150px]" />
          <div className="absolute left-0 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[120px]" />
        </div>

        {/* Navbar */}
        <nav className="sticky top-0 z-40 border-b border-zinc-800 bg-black/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6">
            <div>
              <h1 className="text-2xl font-bold tracking-[0.5em] text-yellow-500">
                MIDNIGHT
              </h1>

              <p className="text-[10px] tracking-[0.4em] text-zinc-500">
                SMOKEZ
              </p>
            </div>

            <div className="hidden md:flex gap-8 text-zinc-300">
              <a href="#">Shop</a>
              <a href="#">Brands</a>
              <a href="#">New Arrivals</a>
              <a href="#">Contact</a>
            </div>

            <button className="rounded-full border border-yellow-500/20 px-5 py-2">
  21+
</button>
          </div>
        </nav>

        {/* Hero */}
        <section className="min-h-[90vh] flex items-center">
          <div className="mx-auto max-w-7xl w-full px-8 grid lg:grid-cols-2 gap-20 items-center">

            <div>
              <p className="uppercase tracking-[0.5em] text-yellow-500 text-sm mb-6">
                Premium Collection
              </p>

              <h1 className="text-7xl md:text-9xl font-black leading-[0.9]">
                MIDNIGHT
                <br />
                SMOKEZ
              </h1>

              <p className="mt-8 text-2xl font-semibold">
  EVERY BRAND.
  <br />
  EVERY FLAVOR.
  <br />
</p>

              <p className="mt-8 text-zinc-400 max-w-xl">
                Premium products from Geek Bar, Raz, Lost Mary,
                Cali and Fogger.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a

  href="#collection"

  className="rounded-full bg-yellow-500 px-8 py-4 font-bold text-black hover:bg-yellow-400 transition"

>

  SHOP NOW

</a>

<a
  href="#collection"
  className="rounded-full border border-zinc-700 px-8 py-4"
>
  VIEW BRANDS
</a>
              </div>

              <div className="mt-12 flex gap-10 text-sm text-zinc-400">
                <div>
                  <p className="text-2xl font-bold text-yellow-500">100+</p>
                  <p>Flavors</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-yellow-500">25+</p>
                  <p>Brands</p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-yellow-500">21+</p>
                  <p>Verified</p>
                </div>
              </div>
            </div>

<div className="relative h-[500px] overflow-hidden">
<div className="absolute inset-0 flex items-center justify-center">
  <div className="h-[700px] w-[700px] rounded-full bg-fuchsia-500/30 blur-[300px]" />
</div>
<div
  className="relative z-10 flex flex-col gap-16 text-8xl font-black uppercase text-purple-400/60"
  style={{
    animation: "marquee 20s linear infinite",
    textShadow: `
      0 0 10px rgba(168,85,247,.4),
      0 0 20px rgba(168,85,247,.4),
      0 0 40px rgba(168,85,247,.3),
      0 0 80px rgba(168,85,247,.2)
    `
  }}
>
    {/* FIRST SET */}
    <span className="text-yellow-500/50">
  Geek Bar
</span>
    <span>Raz</span>
    <span>Lost Mary</span>
    <span>Fogger</span>
    <span>Cali</span>
    <span>Flum</span>
    <span>Orion</span>
    <span>Air Bar</span>
    <span>Tyson</span>
    <span>Muha</span>

    {/* SECOND IDENTICAL SET */}
    <span className="text-yellow-500/50">
  Geek Bar
</span>
    <span>Raz</span>
    <span>Lost Mary</span>
    <span>Fogger</span>
    <span>Cali</span>
    <span>Flum</span>
    <span>Orion</span>
    <span>Air Bar</span>
    <span>Tyson</span>
    <span>Muha</span>
  </div>

</div>

          </div>
        </section>





        <section id="collection" className="max-w-7xl mx-auto px-8 py-24">
  <h2 className="text-center text-5xl font-bold mb-4">
    Featured Collection
  </h2>

  <p className="text-center text-zinc-500 mb-16">
    Premium disposables from the industry's top brands.
  </p>

  <div className="grid md:grid-cols-4 gap-8">

  <a

  href="/geek-bar"

  className="rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(234,179,8,.25)] transition-all duration-300 block"

>

  <img

    src="/geekbar.png"

    alt="Geek Bar"

    className="h-64 mx-auto object-contain transition-transform duration-300 hover:scale-110"

  />

  <h3 className="mt-6 text-center text-xl font-bold">

    Geek Bar Pulse X

  </h3>

</a>

<a
  href="/geek-bar-15000"
  className="rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(234,179,8,.25)] transition-all duration-300 block"
>
  <img
    src="/geekbar-pulse.webp"
    alt="Geek Bar Pulse 15000"
    className="h-64 mx-auto object-contain transition-transform duration-300 hover:scale-110"
  />

  <h3 className="mt-6 text-center text-xl font-bold">
    Geek Bar Pulse 15000
  </h3>
</a>

<div className="rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(234,179,8,.25)] transition-all duration-300">
  <img
    src="/lostmary.webp"
        alt="Lost Mary"
        className="h-64 mx-auto object-contain transition-transform duration-300 hover:scale-110"
      />
      <h3 className="mt-6 text-center text-xl font-bold">
        Lost Mary
      </h3>
    </div>

    <a

  href="/raz"

  className="rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(234,179,8,.25)] transition-all duration-300 block"

>

  <img

    src="/raz.webp"

    alt="Raz"

    className="h-64 mx-auto object-contain transition-transform duration-300 hover:scale-110"

  />

  <h3 className="mt-6 text-center text-xl font-bold">

    Raz DC25000

  </h3>

</a>
       

    <div className="rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(234,179,8,.25)] transition-all duration-300">
      <img
        src="/fogger.webp"
        alt="Fogger"
        className="h-64 mx-auto object-contain transition-transform duration-300 hover:scale-110"
      />
      <h3 className="mt-6 text-center text-xl font-bold">
        Fogger Switch Pro
      </h3>
    </div>
<div className="rounded-3xl border border-zinc-800 bg-zinc-950/50 p-6 hover:border-yellow-500/40 hover:shadow-[0_0_40px_rgba(234,179,8,.25)] transition-all duration-300">

  <img

    src="/cali.avif"

    alt="Cali"

    className="h-64 mx-auto object-contain transition-transform duration-300 hover:scale-110"

  />

  <h3 className="mt-6 text-center text-xl font-bold">

    Cali

  </h3>

</div>

  </div>
</section>

        {/* Footer */}
        <footer className="border-t border-zinc-800 py-16 text-center">
          <h3 className="text-2xl font-bold tracking-[0.4em] text-yellow-500">
            MIDNIGHT
          </h3>

          <p className="mt-6 text-zinc-500">
            Curated For Those Who Expect More.
          </p>

          <p className="mt-6 text-zinc-600">
            © 2026 Midnight Smokez
          </p>
        </footer>

      </main>
    </>
  );
}