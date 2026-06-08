type MapPinProps = {
  label: string;
  top: string;
  left: string;
};

export function MapPin({ label, top, left }: MapPinProps) {
  return (
    <div
      className="map-pin group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center"
      style={{ top, left }}
    >
      <div className="pin-label absolute bottom-full mb-2 whitespace-nowrap rounded border border-white/10 bg-[#1a1a1a] px-2.5 py-1 text-[10px] font-bold uppercase text-white transition-all group-hover:-translate-y-1 group-hover:bg-primary-container">
        {label}
      </div>
      <div className="pin-pulse absolute h-3.5 w-3.5 rounded-full bg-primary-container opacity-60" />
      <div className="pin-dot relative z-[2] h-3.5 w-3.5 rounded-full border-2 border-white bg-primary-container shadow-[0_0_15px_rgba(227,6,19,0.6)]" />
    </div>
  );
}
