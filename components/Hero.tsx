export default function Hero() {
  return (
    <section id="top" className="mx-auto flex min-h-[78vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <p className="mb-4 animate-fade-up rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold backdrop-blur-md">
        Panel Hosting · Jadi Bot Otomatis
      </p>
      <h1 className="animate-fade-up text-5xl font-bold leading-[1.05] md:text-7xl">
        Panel kencang.
        <br />
        Bot langsung jalan.
      </h1>
      <p className="mt-6 max-w-xl animate-fade-up text-lg text-white/70">
        Beli panel, aktifkan bot WhatsApp, dan kelola semuanya dari satu tempat — tanpa chat admin.
      </p>
      <div className="mt-8 flex animate-fade-up flex-wrap justify-center gap-3">
        <a href="#katalog" className="btn-primary !px-7 !py-3">Lihat Panel</a>
        <a href="#jadi-bot" className="btn-secondary !px-7 !py-3">Coba Jadi Bot</a>
      </div>
    </section>
  );
}
