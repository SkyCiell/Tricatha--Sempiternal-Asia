import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

function Masonry({
  items = [],
  onItemClick,
  onItemNavigate,
  className = ''
}) {
  const handleCardClick = (e, item) => {
    if (onItemNavigate) {
      onItemNavigate(item);
    } else if (onItemClick) {
      onItemClick(item);
    } else if (item.slug) {
      const targetUrl = `/events/${item.slug}`;
      if (typeof window !== 'undefined') {
        window.history.pushState(null, '', targetUrl);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    } else if (item.url) {
      window.location.href = item.url;
    }
  };

  const count = items.length;

  // Determine grid container configuration based on item count for a 100% flush seamless layout
  let gridColsClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
  if (count === 1) {
    gridColsClass = 'grid-cols-1 max-w-4xl mx-auto';
  } else if (count === 2) {
    gridColsClass = 'grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto';
  } else if (count === 4) {
    gridColsClass = 'grid-cols-1 md:grid-cols-2';
  }

  // Calculate dynamic spans per item so every row is completely flush with gap: 0
  const getItemSpans = (idx) => {
    if (count === 1) {
      return 'col-span-1 min-h-[360px] sm:min-h-[440px]';
    }

    if (count === 2) {
      return 'col-span-1 min-h-[320px] sm:min-h-[380px]';
    }

    if (count === 3) {
      return idx === 2
        ? 'col-span-1 md:col-span-2 lg:col-span-1 min-h-[280px] sm:min-h-[340px]'
        : 'col-span-1 min-h-[300px] sm:min-h-[360px]';
    }

    if (count === 4) {
      // 2x2 flush grid
      return 'col-span-1 min-h-[300px] sm:min-h-[340px]';
    }

    if (count === 5) {
      if (idx === 0) return 'col-span-1 md:col-span-2 lg:col-span-2 min-h-[320px] sm:min-h-[380px]';
      if (idx === 1) return 'col-span-1 md:col-span-1 lg:col-span-1 min-h-[280px] sm:min-h-[380px]';
      return 'col-span-1 md:col-span-1 lg:col-span-1 min-h-[280px] sm:min-h-[320px]';
    }

    if (count === 6) {
      // 6 items: 1 flagship 2x2 (top-left) + 2 stacked standard (top-right) + 3 standard across bottom
      if (idx === 0) {
        return 'col-span-1 md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[360px] sm:min-h-[460px] lg:min-h-[560px]';
      }
      if (idx === 1 || idx === 2) {
        return 'col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1 min-h-[260px] sm:min-h-[280px]';
      }
      if (idx === 3 || idx === 4) {
        return 'col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1 min-h-[260px] sm:min-h-[290px]';
      }
      return 'col-span-1 md:col-span-2 lg:col-span-1 lg:row-span-1 min-h-[260px] sm:min-h-[290px]';
    }

    if (count >= 7) {
      // Top 6 flush bento + full-width panoramic closure on desktop, balanced pair on tablet
      if (idx === 0) {
        return 'col-span-1 md:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[360px] sm:min-h-[460px] lg:min-h-[560px]';
      }
      if (idx === 1 || idx === 2) {
        return 'col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1 min-h-[260px] sm:min-h-[280px]';
      }
      if (idx === 3 || idx === 4 || idx === 5) {
        return 'col-span-1 md:col-span-1 lg:col-span-1 lg:row-span-1 min-h-[260px] sm:min-h-[290px]';
      }
      if (idx === 6) {
        return 'col-span-1 md:col-span-1 lg:col-span-3 lg:row-span-1 min-h-[280px] sm:min-h-[320px]';
      }
      const tailCount = count - 7;
      const tailIdx = idx - 7;
      const isLastItem = idx === count - 1;
      const mdLastSpan = tailCount % 2 === 1 && isLastItem ? 'md:col-span-2' : 'md:col-span-1';
      let lgTailSpan = 'lg:col-span-1';
      if (tailCount % 3 === 1 && isLastItem) {
        lgTailSpan = 'lg:col-span-3';
      } else if (tailCount % 3 === 2 && tailIdx >= tailCount - 2 && isLastItem) {
        lgTailSpan = 'lg:col-span-2';
      }
      return `col-span-1 ${mdLastSpan} ${lgTailSpan} min-h-[260px] sm:min-h-[290px]`;
    }

    return 'col-span-1 min-h-[280px]';
  };

  return (
    <div className={`w-full overflow-hidden rounded-xl sm:rounded-2xl border-0 bg-[#071731] shadow-xl ${className}`}>
      {/*
        Seamless Edge-to-Edge Event Grid:
        - Strict gap: 0, row-gap: 0, column-gap: 0 across all breakpoints
        - Zero borders, margins, outlines, or rounding on individual cards
        - Outer rounded corners clipped exclusively by the container perimeter
      */}
      <div
        className={`grid ${gridColsClass} gap-0 gap-x-0 gap-y-0 m-0 p-0`}
        style={{ gap: 0, rowGap: 0, columnGap: 0 }}
      >
        {items.map((item, index) => {
          const id = String(item.id || item.slug || index);
          const venueName = (item.location || item.venue || '').split(',')[0];
          const spanClasses = getItemSpans(index);
          const isLarge = index === 0 && (count === 6 || count >= 7);

          return (
            <div
              key={id}
              className={`group relative flex flex-col justify-end w-full h-full rounded-none border-0 outline-none shadow-none m-0 p-0 overflow-hidden cursor-pointer select-none bg-[#071731] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C8102E] focus-visible:z-20 ${spanClasses}`}
              onClick={(e) => handleCardClick(e, item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(e, item);
                }
              }}
              aria-label={`${item.title}: ${item.category || 'Event'} (${item.year || ''})`}
            >
              {/* Full-bleed Photo filling entire card with object-fit: cover */}
              <OptimizedImage
                src={item.img || item.coverImage}
                fallbackSrc={item.fallbackImg}
                alt={item.title}
                sizes={isLarge
                  ? '(max-width: 767px) 100vw, (max-width: 1023px) 100vw, 66vw'
                  : '(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw'
                }
                loading={index < 2 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
                decoding="async"
                className={`block absolute inset-0 w-full h-full object-cover ${item.imgPosition || 'object-center'} md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-105 pointer-events-none`}
              />

              {/* Bottom Gradient Overlay for Typography Legibility without obscuring subjects */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050F22]/85 via-[#071731]/25 via-40% to-transparent md:group-hover:via-[#071731]/15 transition-colors duration-500 pointer-events-none" />

              {/* Top-Right Corner Arrow Badge */}
              <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-8 h-8 rounded-full bg-black/65 md:bg-black/40 md:backdrop-blur-xs border border-white/20 flex items-center justify-center text-white opacity-85 group-hover:opacity-100 md:group-hover:scale-105 group-hover:bg-[#C8102E] group-hover:border-transparent transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              {/* Integrated Editorial Typography: Category, Year, Title, Venue, Description */}
              <div className="relative z-10 p-5 sm:p-6 lg:p-7 text-left pointer-events-none space-y-1.5 sm:space-y-2">
                {/* Category & Year Tag */}
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#C8102E] font-semibold">
                  <span>{item.category || 'MICE'}</span>
                  <span className="text-white/40">·</span>
                  <span className="text-slate-300 font-normal">{item.year || ''}</span>
                </div>

                {/* Event Headline */}
                <h3 className={`font-heading font-bold text-white tracking-tight leading-snug group-hover:text-slate-100 transition-colors ${isLarge
                  ? 'text-xl sm:text-2xl lg:text-3xl'
                  : 'text-base sm:text-lg lg:text-xl'
                  }`}>
                  {item.title}
                </h3>

                {/* Spatial Venue Location */}
                {venueName && (
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 font-sans line-clamp-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
                    <span>{venueName}</span>
                  </div>
                )}

                {/* Brief Narrative Description */}
                {(item.description || item.scope) && (
                  <p className={`text-xs text-slate-300/85 font-sans leading-relaxed pt-0.5 line-clamp-2 ${isLarge ? 'sm:line-clamp-3' : 'line-clamp-2'
                    }`}>
                    {item.description || item.scope}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default React.memo(Masonry);
