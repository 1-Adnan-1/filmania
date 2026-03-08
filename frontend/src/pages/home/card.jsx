import { CalendarFold } from "lucide-react";
import { Link } from "react-router-dom";

const Card = ({ movie }) => {
  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group relative rounded-2xl overflow-hidden shadow-2xl border border-transparent hover:border-gradient-to-r hover:from-purple-500 hover:to-pink-500 transition-all duration-500"
      style={{ background: "rgba(30,30,30,0.6)" }}
    >
      {/* Poster */}
      <div className="relative h-64 overflow-hidden rounded-t-2xl">
        <img
          src={movie.image}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        {/* Language Tag */}
        <span className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg">
          {movie.language}
        </span>
      </div>

      {/* İçerik */}
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-xl font-bold text-white truncate">{movie.title}</h3>

        <div className="flex items-center gap-2 text-gray-300 text-sm">
          <CalendarFold className="w-4 h-4" />
          <span>{movie.year}</span>
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          {movie.genre.map((genre, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white backdrop-blur-sm hover:bg-purple-500/30 transition-colors duration-300"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default Card;
