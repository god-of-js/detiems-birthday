type EnvelopeProps = {
  open: boolean;
  opening: boolean;
  children: React.ReactNode;
  onOpen: () => void;
};

export function Envelope({ open, opening, onOpen, children }: EnvelopeProps) {
  return (
    <div className="relative w-full">
      {/* Letter */}
      <div
        className={`relative z-20 transform-gpu origin-bottom transition-transform duration-100 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "translate-y-0" : "translate-y-24"
        }`}
      >
        {children}
      </div>

      {/* Envelope */}
      <div
        className={`envelope-scene mx-auto w-full ${
          open ? "relative -mt-56" : "absolute inset-x-0 top-0"
        }`}
        data-opening={opening ? "true" : undefined}
        data-open={open ? "true" : undefined}
      >
        <button
          type="button"
          onClick={onOpen}
          disabled={open || opening}
          aria-label={open ? "Letter opened" : "Open the letter"}
          className="relative block w-full text-left"
        >
          <div className="relative aspect-[1.6/1] w-full">
            {/* Envelope body */}
            <div className="absolute inset-0 z-0 bg-envelope shadow-[0_18px_40px_rgba(37,74,53,0.28)]" />

            {/* Bottom polygon */}
            <div
              className="absolute inset-x-0 bottom-0 z-60 h-[62%] bg-[#1d3c2b]"
              style={{
                clipPath: "polygon(0 18%, 50% 0, 100% 18%, 100% 100%, 0 100%)",
              }}
            />

            {/* Envelope flap */}
            <div
              className="envelope-flap absolute inset-x-0 top-0 z-60 h-[46%] bg-[#2d5740]"
              style={{
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />

            {!open ? (
              <div className="absolute inset-x-0 bottom-6 text-center z-60">
                <p className="font-sans text-[0.7rem] tracking-[0.28em] text-letter/90 uppercase">
                  Click to open
                  <br />
                  <small>Works only if you&apos;re pretty</small>
                </p>
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-6 text-center z-60">
                <p className="font-sans text-[0.7rem] tracking-[0.28em] text-letter/90 uppercase">
                  With so much love baby girl DT
                </p>
              </div>
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
