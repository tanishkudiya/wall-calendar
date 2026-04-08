"use client";

import Image from "next/image";
import { MONTH_IMAGES, MONTH_NAMES } from "@/lib/calendar";

export default function CalendarPhoto({
  month,
  year,
  startDate,
  endDate,
  dayCount,
  dark,
  imgLoaded,
  onImgLoad,
}) {
  return (
    <div className="relative w-full md:w-[42%] min-h-[260px] md:min-h-0 overflow-hidden flex-shrink-0">
      
      {/* Photo */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{ opacity: imgLoaded ? 1 : 0 }}
      >
        <Image
          src={MONTH_IMAGES[month]}
          alt={MONTH_NAMES[month]}
          fill
          className={`object-cover transition-all duration-500 ${
            dark ? "brightness-75 saturate-75" : "brightness-90 saturate-105"
          }`}
          onLoad={onImgLoad}
          priority
        />
      </div>

      {/* Skeleton while loading */}
      {!imgLoaded && (
        <div
          className={`absolute inset-0 animate-pulse ${
            dark ? "bg-slate-800" : "bg-slate-200"
          }`}
        />
      )}

      {/* Blue wave shapes */}
      <svg
        className="absolute bottom-0 left-0 w-[55%] h-[90px]"
        viewBox="0 0 240 90"
        preserveAspectRatio="none"
      >
        <path
          d="M0,90 L0,25 Q60,-5 130,30 Q175,55 240,22 L240,90 Z"
          fill="#1a6ec7"
          opacity="0.93"
        />
      </svg>

      <svg
        className="absolute bottom-0 right-0 w-[62%] h-[90px]"
        viewBox="0 0 280 90"
        preserveAspectRatio="none"
      >
        <path
          d="M0,90 L0,45 Q60,12 130,38 Q200,64 280,18 L280,90 Z"
          fill={dark ? "#0f0f1e" : "#ffffff"}
        />
      </svg>

      {/* Month + Year label */}
      <div className="absolute bottom-4 right-5 text-right z-10">
        <p className="text-white/85 text-sm font-light tracking-[0.2em] uppercase font-sans">
          {year}
        </p>
        <p className="text-white font-playfair text-[2.4rem] font-black leading-none tracking-wide uppercase drop-shadow-lg">
          {MONTH_NAMES[month]}
        </p>
      </div>

      {/* Date range badge */}
      {startDate && endDate && (
        <div className="absolute top-4 left-4 z-10 animate-slide-up">
          <div className="bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl px-3 py-2 text-white">
            <p className="text-xs font-semibold tracking-wide font-sans">
              {startDate.getDate()} – {endDate.getDate()}{" "}
              {MONTH_NAMES[endDate.getMonth()]}
            </p>
            <p className="text-xs text-white/80 font-sans mt-0.5">
              {dayCount} {dayCount === 1 ? "day" : "days"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}