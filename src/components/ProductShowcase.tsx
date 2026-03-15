import ScrollReveal from "./ScrollReveal";

const USAGES = [
  {
    title: "Chấm trái cây",
    description:
      "Phù hợp với hầu hết các loại trái cây, tạo độ ngon vượt trội so với muối thông thường.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
      </svg>
    ),
  },
  {
    title: "Ăn kèm cơm / cháo",
    description:
      "Món ăn đơn giản nhưng cực kỳ bắt cơm, đặc biệt trong các bữa ăn thanh đạm.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12" />
      </svg>
    ),
  },
  {
    title: "Làm cá khô",
    description:
      "Dùng muối sấy để ướp cá giúp khử mùi tanh, tạo mùi thơm đặc trưng khi nướng hoặc chiên.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
      </svg>
    ),
  },
  {
    title: "Ướp món chiên / nướng",
    description:
      "Không cần thêm gia vị khác, chỉ cần một gói muối sấy là đủ vị cho thịt, cá chiên/nướng.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
      </svg>
    ),
  },
  {
    title: "Ướp món kho",
    description:
      "Tạo màu sắc đẹp mắt và hương vị đậm đà cho các món kho gia đình.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
  },
];

const USPS = [
  {
    label: "Thành phần tự nhiên",
    detail: "Muối, tỏi, ớt, đường, bột ngọt theo công thức độc quyền",
  },
  {
    label: "Tiện lợi tối đa",
    detail: "Đã có đầy đủ gia vị, tiết kiệm thời gian chế biến",
  },
  {
    label: "Hương vị hài hòa",
    detail: "Cay nồng ớt, thơm tỏi, mặn ngọt cân bằng, không gắt",
  },
];

export default function ProductShowcase() {
  return (
    <section id="products" className="relative py-28 md:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="orb orb-gold w-[600px] h-[600px] top-1/4 -right-60 animate-[float_12s_ease-in-out_infinite]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-20">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Đặc điểm nổi bật
            </span>
            <h2 className="font-(family-name:--font-playfair) text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-cream">
              Sản phẩm <span className="text-gradient-gold">độc đáo</span>
            </h2>
            <div className="gold-divider mx-auto" />
          </div>
        </ScrollReveal>

        {/* USPs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {USPS.map((usp, i) => (
            <ScrollReveal key={usp.label} delay={i * 100}>
              <div className="glass-card p-8 text-center h-full cursor-pointer">
                <h3 className="text-gold font-(family-name:--font-playfair) text-xl font-semibold mb-3">
                  {usp.label}
                </h3>
                <p className="text-warm-gray text-sm leading-relaxed">
                  {usp.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Section header 2 */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              5 cách sử dụng
            </span>
            <h2 className="font-(family-name:--font-playfair) text-3xl md:text-4xl font-bold mt-4 mb-6 text-cream">
              Hương vị <span className="text-gradient-gold">đa năng</span>
            </h2>
            <div className="gold-divider mx-auto" />
          </div>
        </ScrollReveal>

        {/* Usage cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {USAGES.map((usage, i) => (
            <ScrollReveal key={usage.title} delay={i * 80}>
              <div className="glass-card p-6 text-center group h-full cursor-pointer">
                <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-gold/20 to-champagne/10 flex items-center justify-center text-gold group-hover:from-gold/30 group-hover:to-champagne/20 transition-all duration-300">
                  {usage.icon}
                </div>
                <h3 className="text-cream font-semibold text-sm mb-2">
                  {usage.title}
                </h3>
                <p className="text-warm-gray text-xs leading-relaxed">
                  {usage.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
