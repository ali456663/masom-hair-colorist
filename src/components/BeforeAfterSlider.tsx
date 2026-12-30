import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#EFE6DA] select-none">
      {/* After Image (Full base) */}
      <img
        src={afterImage}
        alt={`نتیجه بعد از ${title}`}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={`وضعیت قبل از ${title}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#2A211C]/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
        قبل
      </span>
      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#B68B56]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
        بعد
      </span>

      {/* Divider line & handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-2 text-[#2A211C] shadow-lg">
          <MoveHorizontal className="h-4 w-4" />
        </div>
      </div>

      {/* Accessible range input overlay */}
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`مقایسه قبل و بعد برای ${title}`}
        dir="ltr"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
