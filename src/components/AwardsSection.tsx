import ScrollReveal from "./ScrollReveal";

const DOMESTIC_AWARDS = [
  "Hàng Việt Nam chất lượng cao 2023",
  "Top 10 Thương hiệu mạnh Đất Việt 2019",
  "Top 10 Thương hiệu dẫn đầu 2017",
  "Thương hiệu uy tín chất lượng",
  "Sản phẩm vì sức khỏe người Việt",
];

const INTL_AWARDS = [
  "Cúp Vàng ASEAN (ASEAN Gold Cup 2014)",
  "Top Ten APEC Qualified & Reputation Brand (Singapore 2016)",
];

export default function AwardsSection() {
  return (
    <section id="awards" className="relative py-28 md:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800 via-dark-900 to-dark-800" />
      <div className="orb orb-gold w-[500px] h-[500px] -bottom-40 right-1/4 animate-[float_14s_ease-in-out_infinite]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Bằng chứng tin cậy
            </span>
            <h2 className="font-(family-name:--font-playfair) text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-cream">
              Giải thưởng & <span className="text-gradient-gold">Chứng nhận</span>
            </h2>
            <div className="gold-divider mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Domestic */}
          <ScrollReveal>
            <div className="glass-card p-8 md:p-10 h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold/20 to-champagne/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0 1 16.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.04 6.04 0 0 1-2.02 1.118M14.27 9.728a6.04 6.04 0 0 1-2.02 1.118m0 0a5.988 5.988 0 0 1-2.5 0" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-cream font-(family-name:--font-playfair) text-xl font-semibold">
                    Giải thưởng trong nước
                  </h3>
                  <p className="text-warm-gray text-xs">Được công nhận tại Việt Nam</p>
                </div>
              </div>

              <ul className="space-y-4">
                {DOMESTIC_AWARDS.map((award, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-gold/10 flex items-center justify-center mt-0.5 group-hover:bg-gold/20 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-gold">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="text-cream/80 text-sm leading-relaxed">{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* International */}
          <ScrollReveal delay={150}>
            <div className="glass-card p-8 md:p-10 h-full border-gold/20 animate-[border-glow_4s_ease-in-out_infinite]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold/30 to-champagne/15 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gold">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 1 0-8.862 12.872M12.75 3.031a9 9 0 0 1 6.69 14.036m0 0-.177-.529A2.25 2.25 0 0 0 17.128 15H16.5l-.324-.324a1.453 1.453 0 0 0-2.328.377l-.036.073a1.586 1.586 0 0 1-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 0 1-5.276 3.67m0 0a9 9 0 0 1-10.275-4.835M15.898 19.067l.113-.451" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-cream font-(family-name:--font-playfair) text-xl font-semibold">
                    Giải thưởng quốc tế
                  </h3>
                  <p className="text-warm-gray text-xs">Vinh danh trên trường quốc tế</p>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {INTL_AWARDS.map((award, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 flex-shrink-0 rounded-full bg-gold/15 flex items-center justify-center mt-0.5 group-hover:bg-gold/25 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 text-gold">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
                      </svg>
                    </div>
                    <span className="text-cream/80 text-sm leading-relaxed">{award}</span>
                  </li>
                ))}
              </ul>

              {/* Highlight quote */}
              <div className="border-t border-glass-border pt-6">
                <p className="text-champagne/60 text-xs italic text-center leading-relaxed">
                  &ldquo;Động lực của chúng tôi — Niềm tin của mọi nhà&rdquo;
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
