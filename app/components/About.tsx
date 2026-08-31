import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/30 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue-600/30 rounded-full blur-[100px]" />

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-[3px] gradient-bg mb-8">
          <Image
            src="/profile.jpg"
            alt="Muhamad Nashiruddin Al Husaini"
            width={160}
            height={160}
            className="w-full h-full rounded-full object-cover"
          />
        </div>

        <p className="text-sm text-gray-400 mb-4 tracking-widest uppercase">
          Halo, saya
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 gradient-text">
          Muhamad Nashiruddin Al Husaini
        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8">
          FullStack Developer yang senang berkomunikasi, terbuka pada hal baru,
          dan sedang membangun fondasi teknis lewat project nyata seperti website ini.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#projects" className="px-6 py-3 rounded-full gradient-bg font-medium hover:opacity-90 transition">
            Lihat Project
          </a>
          <a href="#contact" className="px-6 py-3 rounded-full border border-white/20 font-medium hover:bg-white/10 transition">
            Hubungi Saya
          </a>
        </div>
      </div>
    </section>
  );
}