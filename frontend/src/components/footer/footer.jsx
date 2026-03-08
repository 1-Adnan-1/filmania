const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-[#0b1120] text-slate-100 border-t border-white/10 shadow-[0_-20px_60px_rgba(15,23,42,0.9)]">
      <div className="relative px-0">
        <div className="relative container mx-auto px-6 py-10 lg:py-12">
          <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-4">
            {/* marka / açıklama */}
            <div className="md:col-span-1 lg:col-span-1 space-y-4">
              <div className="flex items-center gap-2">
                <img
                  src="/logo-2.png"
                  alt="logo"
                  width={55}
                  height={55}
                  className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                />
                <div>
                  <p className="font-bold text-2xl gradient-text">Filmania</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Discover • Rate • Enjoy
                  </p>
                </div>
              </div>

              <p className="max-w-sm text-sm text-slate-300/80 leading-relaxed">
                En sevdiğiniz filmleri keşfedin, detaylara göz atın ve kendi
                film listenizi yönetin. Modern, hızlı ve keyifli bir film
                deneyimi.
              </p>
            </div>

            {/* keşfet linkleri */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                KEŞFET
              </h3>
              <nav className="flex flex-col gap-2 text-sm">
                <a
                  href="/"
                  className="flex items-center gap-2 text-slate-200/90 transition-all hover:text-pink-300 hover:translate-x-0.5"
                >
                  <span className="h-1 w-1 rounded-full bg-pink-400" />
                  Ana Sayfa
                </a>
                <a
                  href="/create"
                  className="flex items-center gap-2 text-slate-200/90 transition-all hover:text-pink-300 hover:translate-x-0.5"
                >
                  <span className="h-1 w-1 rounded-full bg-purple-400" />
                  Film Ekle
                </a>
                <a
                  href="#top-rated"
                  className="flex items-center gap-2 text-slate-200/90 transition-all hover:text-pink-300 hover:translate-x-0.5"
                >
                  <span className="h-1 w-1 rounded-full bg-indigo-400" />
                  Popüler Filmler
                </a>
              </nav>
            </div>

            {/* hakkında */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                HAKKINDA
              </h3>
              <nav className="flex flex-col gap-2 text-sm">
                <a
                  href="#about"
                  className="text-slate-200/90 transition-colors hover:text-pink-300"
                >
                  Proje Hakkında
                </a>
                <a
                  href="#contact"
                  className="text-slate-200/90 transition-colors hover:text-pink-300"
                >
                  İletişim
                </a>
                <a
                  href="#privacy"
                  className="text-slate-200/90 transition-colors hover:text-pink-300"
                >
                  Gizlilik &amp; Koşullar
                </a>
              </nav>
            </div>

            {/* bülten + sosyal */}
            <div className="space-y-3 md:col-span-1 lg:col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                GÜNCEL KAL
              </h3>
              <p className="text-sm text-slate-300/80">
                Yeni eklenen filmleri ve özellikleri kaçırmamak için e-posta
                bültenimize katılın.
              </p>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  placeholder="E-posta adresiniz"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none ring-1 ring-transparent transition focus:border-pink-400/70 focus:ring-pink-500/40"
                />
                <button
                  type="submit"
                  className="btn-gradient px-6 rounded-full font-semibold text-sm  text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  Abone Ol
                </button>
              </form>

              <div className="mt-3 flex items-center gap-3 text-sm">
                <span className="text-slate-400">Bizi takip edin</span>
                <div className="flex gap-2">
                  {/* sahte sosyal ikonlar */}
                  <a
                    href="#"
                    aria-label="Github"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-200 transition hover:border-pink-400 hover:bg-pink-500/20 hover:text-pink-200"
                  >
                    <span className="text-xs font-semibold">GH</span>
                  </a>
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-200 transition hover:border-pink-400 hover:bg-pink-500/20 hover:text-pink-200"
                  >
                    <span className="text-xs font-semibold">X</span>
                  </a>
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-900/60 text-slate-200 transition hover:border-pink-400 hover:bg-pink-500/20 hover:text-pink-200"
                  >
                    <span className="text-xs font-semibold">IG</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* alt satır */}
          <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year}{" "}
              <span className="font-medium text-slate-200">Filmania</span>. Tüm
              hakları saklıdır.
            </p>
            <p className="flex flex-wrap items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              <span>Film tutkusu ile geliştirildi.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
