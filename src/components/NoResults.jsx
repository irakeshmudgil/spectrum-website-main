import { useState } from 'react'

/**
 * NoResults — shown in SearchResults when query returns 0 matches.
 * Matches the screenshot: sad magnifier icon, message, CTA banner below.
 */
const NoResults = ({ query }) => {
  const [prompt, setPrompt] = useState('')

  return (
    <div className="py-10">

      {/* Empty state illustration + message */}
      <div className="flex flex-col items-center justify-center py-16 text-center">
        {/* Magnifier with sad face — SVG illustration */}
        <div className="relative mb-6 select-none">
          {/* Question marks floating around */}
          <span className="absolute -top-3 -left-6 text-white/20 text-2xl font-bold">?</span>
          <span className="absolute -top-5 right-0 text-white/15 text-lg font-bold">?</span>
          <span className="absolute bottom-0 -right-6 text-white/20 text-xl font-bold">?</span>

          {/* Magnifier icon */}
          <svg
            viewBox="0 0 96 96"
            className="w-24 h-24 text-white/20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Circle of magnifier */}
            <circle cx="40" cy="40" r="26" />
            {/* Handle */}
            <line x1="59" y1="59" x2="80" y2="80" strokeWidth="6" strokeLinecap="round" />
            {/* Sad face inside */}
            {/* Eyes */}
            <circle cx="33" cy="36" r="2.5" fill="currentColor" stroke="none" />
            <circle cx="47" cy="36" r="2.5" fill="currentColor" stroke="none" />
            {/* Sad mouth */}
            <path d="M33 47 Q40 42 47 47" strokeWidth="2.5" />
          </svg>
        </div>

        <h3 className="text-white text-xl font-bold mb-2">No matching artists found</h3>
        <p className="text-white/40 text-sm max-w-sm leading-relaxed">
          Hmm... we couldn't find your match.
          <br />
          Try adjusting your filters or tell us what you're looking for — we'll help you find the right fit.
        </p>
      </div>

      {/* CTA Banner — "Tell us about your event" */}
      <div
        className="rounded-2xl overflow-hidden mx-auto max-w-3xl"
        style={{ background: 'linear-gradient(135deg, #0f1535 0%, #1a1040 60%, #2a0f2e 100%)' }}
      >
        {/* Top section */}
        <div className="px-8 pt-8 pb-6 text-center">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest italic mb-2">
            Tell us about your event, occasion or project.
          </p>
          <p className="text-white/50 text-sm">A few keywords are all we need.</p>
        </div>

        {/* Input row */}
        <div className="px-8 pb-8">
          <div className="flex items-center bg-[#0d1128] border border-white/10 rounded-xl px-4 py-1 gap-3">
            {/* Orange left accent */}
            <div className="w-1 h-8 rounded-full bg-orange-500 shrink-0" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Energetic DJ for a rooftop party in Delhi..."
              className="flex-1 bg-transparent text-white text-sm placeholder-white/30 outline-none py-3"
            />
            <button className="shrink-0 flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
              Find Match with AI
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default NoResults
