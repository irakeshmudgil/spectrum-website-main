import mobApp from '../assets/mob-app.png'

const DiscoverBook = () => {
  return (
    <section className="section-standard section-standard--banner">
      <div className="section-standard__container">

        {/*
          Outer card — left half dark navy, right half slightly lighter navy.
          Phone is fully inside with padding — no overflow, no clipping.
          Card height is tall enough to show a good portion of the phone.
        */}
        <div
          className="relative rounded-3xl overflow-hidden flex flex-row"
          style={{ background: '#0d1128' }}
        >
          {/* Dark purple ellipse blob — left decoration only */}
          <div
            className="absolute left-0 top-0 bottom-0 pointer-events-none"
            style={{
              width: '55%',
              background: 'radial-gradient(ellipse at 10% 55%, #21104a 0%, #160e35 25%, transparent 60%)',
            }}
          />

          {/* LEFT — text content, 50% */}
          <div className="relative z-10 w-1/2 flex flex-col justify-center px-12 py-14">
            <span className="text-orange-500 text-[11px] font-bold uppercase tracking-widest italic mb-5">
              Mobile App For Artists
            </span>

            <h2 className="text-white text-3xl font-extrabold leading-tight mb-5">
              Your talent deserves<br />to be discovered.
            </h2>

            <p className="text-white/50 text-[13px] leading-relaxed mb-9 max-w-[300px]">
              Create your Spectrum profile, showcase your work,
              share what you do, and stay open to new
              opportunities — all from the app.
            </p>

            {/* Store buttons */}
            <div className="flex items-center gap-4 flex-wrap">
              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-2 bg-black border border-white/20 hover:border-white/40 text-white px-4 py-2.5 rounded-xl transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
                  <path d="M3.18 23.5c-.36-.2-.6-.58-.6-1.05V1.55c0-.47.24-.85.6-1.05l.1-.05 12.37 12.37v.26L3.28 23.55l-.1-.05z" fill="#EA4335"/>
                  <path d="M19.73 16.98l-4.17-4.17v-.27l4.17-4.17.1.06 4.94 2.81c1.41.8 1.41 2.11 0 2.91l-4.94 2.8-.1.03z" fill="#FBBC04"/>
                  <path d="M19.83 16.95L15.56 12.7 3.18 25.08c.47.5 1.23.55 2.1.06l14.55-8.19z" fill="#34A853"/>
                  <path d="M19.83 8.45L5.28.26C4.4-.23 3.65-.17 3.18.33L15.56 12.7l4.27-4.25z" fill="#4285F4"/>
                </svg>
                <div className="flex flex-col leading-none">
                  <span className="text-white/40 text-[9px] uppercase tracking-wide">Get it on</span>
                  <span className="text-white text-[13px] font-semibold">Google Play</span>
                </div>
              </a>

              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-2 bg-black border border-white/20 hover:border-white/40 text-white px-4 py-2.5 rounded-xl transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="white">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="flex flex-col leading-none">
                  <span className="text-white/40 text-[9px] uppercase tracking-wide">Download on the</span>
                  <span className="text-white text-[13px] font-semibold">App Store</span>
                </div>
              </a>
            </div>
          </div>

          {/*
            RIGHT — phone panel, 50%.
            Slightly lighter navy background to create the two-tone look from the screenshot.
            Phone image is fully contained inside with generous padding — no overflow.
          */}
          <div
            className="relative z-10 w-1/2 flex items-center justify-center py-10 px-8"
            style={{ background: '#111425' }}
          >
            {/* Subtle inner glow behind phone */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at 50% 50%, rgba(120,60,200,0.12) 0%, transparent 70%)',
              }}
            />
            <img
              src={mobApp}
              alt="Spectrum Mobile App"
              className="relative z-10 object-contain drop-shadow-2xl"
              style={{
                /*
                  Phone aspect ratio: 750:1624 ≈ 0.462
                  At width 220px → height ≈ 476px. That's our natural size.
                  We cap height to fit nicely inside the card with py-10 padding.
                */
                maxHeight: '460px',
                maxWidth: '100%',
                width: 'auto',
                height: 'auto',
              }}
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default DiscoverBook
