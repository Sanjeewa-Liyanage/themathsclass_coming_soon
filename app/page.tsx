import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans flex flex-col">

      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 ">
        <div className="w-full px-6 pt-3 pb-2 flex items-center justify-center">
          <Image src="/logo.svg" alt="The Maths Class logo" width={60} height={60} />
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="flex-1 overflow-hidden animate-breathe flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(53deg, rgba(255, 255, 255, 0.43) 43%, rgba(251, 181, 184, 0.58) 53%, rgb(255, 255, 255) 66%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-1 flex flex-col md:flex-row items-center gap-10 mt-10 md:mt-20 w-full">
          {/* Left */}
          <div className="flex-1 flex flex-col items-center gap-5 text-center z-10">
            <Image src="/logo.svg" alt="The Maths Class logo" width={170} height={170} priority />
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900 leading-tight">
                DIMUTHU DILSHAN
              </h1>
              <p className="text-lg font-semibold text-gray-600 tracking-widest uppercase">
                The Maths Class
              </p>
            </div>
            {/* Sinhala tagline */}
            <p className="text-gray-700 text-base">
              ඉගෙනීම කියන්නෙම{" "}
              <span className="text-red-600 font-bold italic">investment</span>{" "}
              එකක්
            </p>
            
            <div className="mt-6 flex flex-col items-center gap-3">
              <span className="bg-red-600 text-white font-bold px-8 py-3 rounded-full text-xl shadow-lg tracking-widest uppercase animate-pulse">
                Coming Soon
              </span>
              <p className="text-sm text-gray-500 font-medium">We are preparing something amazing for you.</p>
            </div>
          </div>

          {/* Right — hero image + math symbols */}
          <div className="flex-1 relative flex items-end justify-center min-h-[280px] md:min-h-[420px] self-end pt-10 md:pt-0 w-full">
            {/* Decorative math symbols (behind teacher) */}
            <Image src="/Pi.svg" width={175} height={175} className="absolute top-0 right-12 md:top-auto md:bottom-110 left-auto md:left-30 md:right-32 w-16 h-16 md:w-44 md:h-44 opacity-70 pointer-events-none z-0 floating-slow" alt={"Pi"} />
            <Image src="/Lambda.svg" width={170} height={170} className="absolute top-30 right-4 md:right-20 w-14 h-14 md:w-44 md:h-44 opacity-70 pointer-events-none z-0 floating" alt={""} />
            <Image src="/Sigma.svg" width={160} height={140} className="absolute bottom-20 left-2 md:left-8 w-12 h-12 md:w-40 md:h-36 opacity-70 pointer-events-none z-0 floating-fast" alt={""} />

            {/* Teacher image placeholder */}
            <div className="relative z-10 w-56 h-[300px] md:w-[380px] md:h-[520px] rounded-2xl overflow-hidden bg-transparent pt-10 md:pt-20">
              <Image
                src="/teacher.svg"
                alt="Dimuthu Dilshan"
                fill
                className="object-cover object-top"
                priority 
                style={{ filter: "drop-shadow(0px 10px 20px rgba(0, 0, 0, 0.4))" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        <p>
          © {new Date().getFullYear()} Dimuthu Dilshan — The Maths Class. All
          rights reserved.
        </p>
      </footer>
    </main>
  );
}