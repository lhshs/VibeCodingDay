
import React from 'react';
import { AdContent, BannerSize } from '../types';

interface BannerProps {
  size: BannerSize;
  content: AdContent;
  imageUrl: string;
}

const Banner: React.FC<BannerProps> = ({ size, content, imageUrl }) => {
  const isHorizontal = size.width > size.height;
  const isSquare = size.width === size.height;
  const isVertical = size.height > size.width;

  const containerStyle: React.CSSProperties = {
    width: `${size.width}px`,
    height: `${size.height}px`,
    backgroundColor: '#fffaf5', // Warm light background for fallback
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: isVertical ? 'column' : 'row',
  };

  return (
    <div className="flex flex-col items-center gap-4 group">
      <div className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.2em] mb-1">
        {size.name} <span className="text-orange-200 ml-1">|</span> {size.width}x{size.height}
      </div>
      <div 
        className="rounded-2xl shadow-xl transition-all duration-500 group-hover:scale-[1.03] group-hover:shadow-2xl group-hover:shadow-orange-500/10 border border-orange-50 overflow-hidden"
        style={containerStyle}
      >
        {/* Background Hero Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={imageUrl} 
            alt="Hero" 
            className="w-full h-full object-cover opacity-80" 
          />
          {/* Warm Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className={`relative z-10 w-full h-full p-5 flex flex-col ${isVertical ? 'justify-end' : 'justify-center'} gap-3`}>
          <h3 
            className="font-display font-bold leading-[1.15]" 
            style={{ 
              color: '#ffffff', // Fixed white for better contrast on dark overlay
              fontSize: size.height < 100 ? '14px' : size.width < 200 ? '18px' : '24px',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            {content.headline}
          </h3>
          
          {size.height > 180 && (
            <p className="text-stone-100 text-[11px] leading-relaxed line-clamp-3 opacity-90 drop-shadow-sm">
              {content.subheadline}
            </p>
          )}

          <div className={`${size.height < 80 ? 'hidden' : 'block'} mt-2`}>
            <button
              className="px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-90 shadow-lg"
              style={{ 
                backgroundColor: content.accentColor,
                color: '#fff',
                boxShadow: `0 4px 14px -3px ${content.accentColor}66`
              }}
            >
              {content.cta}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
