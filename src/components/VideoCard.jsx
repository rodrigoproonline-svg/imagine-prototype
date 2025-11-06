import React from 'react';

export default function VideoCard({
  thumbnail,
  prompt,
  duration,
  onClick,
  showActions = true,
  likes = 0,
  liked = false,
  saved = false
}) {
  const isInteractive = typeof onClick === 'function';

  return (
    <div
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(event) => {
        if (isInteractive && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          onClick();
        }
      }}
      className={`${
        isInteractive ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-softViolet' : ''
      } rounded-3xl bg-white/70 p-4 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
      aria-label={isInteractive ? `Abrir vídeo: ${prompt}` : undefined}
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
        <img
          src={thumbnail}
          alt={`Pré-visualização do vídeo: ${prompt}`}
          className="h-full w-full object-cover"
        />
        <span className="absolute right-3 top-3 rounded-full bg-smokeBlack/70 px-3 py-1 text-xs font-medium text-offWhite">
          {duration}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-smokeBlack/60 via-smokeBlack/20 to-transparent" />
        <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 backdrop-blur">
          <span className="text-2xl text-offWhite">▶</span>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        <h3 className="font-display text-xl font-semibold text-smokeBlack line-clamp-2">{prompt}</h3>
        {showActions && (
          <div className="flex items-center justify-between text-sm text-smokeBlack/70">
            <span className={`flex items-center gap-2 ${liked ? 'text-warmOrange' : ''}`}>❤️ {likes}</span>
            <span className={`flex items-center gap-2 ${saved ? 'text-softViolet' : ''}`}>
              💾 {saved ? 'Salvo' : 'Salvar'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
