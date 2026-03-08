const Hero = ({ setSearchValue }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const text = e.target[0].value.trim().toLowerCase();
    setSearchValue(text);
  };

  return (
    <div className="relative overflow-hidden px-6 py-24 md:py-32">
      {/* Arkaplan: gradient + floating blur shapes */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900"></div>
      <div className="absolute -top-20 -left-32 w-96 h-96 bg-purple-700/40 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute -bottom-24 -right-32 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute inset-0 bg-black/30"></div>

      {/* İçerik */}
      <div className="relative z-10 container max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-45 animate-fade-in">
        {/* Logo Sol Taraf */}
        <div className="flex-shrink-0">
          <img
            src="/logo-1.png"
            alt="Filmania Logo"
            className="w-40 h-40 md:w-55 md:h-55 object-contain"
          />
        </div>

        {/* Başlık, Paragraf ve Arama Formu Alt Alta */}
        <div className="flex-1 flex flex-col gap-6 justify-center text-center md:text-left">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-400 to-red-500 bg-clip-text text-transparent drop-shadow-lg">
            Hoşgeldiniz
          </h1>
          <p className="text-lg md:text-2xl font-medium text-gray-200 max-w-3xl">
            Milyonlarca Film, Dizi ve Aktörleri Keşfedin
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row gap-4 justify-start max-w-xl glass rounded-3xl p-3 md:p-4 shadow-2xl"
          >
            <input
              type="text"
              className="flex-1 bg-transparent px-5 text-white placeholder:text-gray-300 text-lg outline-none rounded-xl"
              placeholder="Film, dizi veya aktör arayın..."
            />
            <button className="btn-gradient px-8 py-3 font-semibold rounded-xl hover:scale-105 transition-transform duration-300 shadow-lg cursor-pointer">
              Ara
            </button>
          </form>
        </div>
      </div>

      {/* Floating Shapes Animation */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 8s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Hero;
