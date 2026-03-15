import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/product-hero.png"
          alt="Muối Sấy Ngọc Yến - Sản phẩm gia vị cao cấp"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/70 via-dark-900/50 to-dark-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 via-transparent to-dark-900/60" />
      </div>

      {/* Decorative orbs */}
      <div className="orb orb-gold w-[500px] h-[500px] -top-40 -right-40 animate-[float_8s_ease-in-out_infinite]" />
      <div className="orb orb-champagne w-[400px] h-[400px] -bottom-20 -left-20 animate-[float_10s_ease-in-out_infinite_2s]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-gold animate-[shimmer_2s_ease-in-out_infinite]" />
            <span className="text-gold text-xs tracking-[0.25em] uppercase font-medium">
              Vua Muối Sấy
            </span>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h2 className="font-(family-name:--font-playfair) text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-6">
            <span className="text-cream">Muối Sấy</span>
            <br />
            <span className="text-gradient-gold">Ngọc Yến</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <p className="text-champagne/80 text-lg md:text-xl max-w-2xl mx-auto mb-4 font-light leading-relaxed">
            Hương vị tuyệt hảo cho từng bữa ăn
          </p>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <p className="text-warm-gray text-sm md:text-base max-w-xl mx-auto mb-10 italic leading-relaxed">
            &ldquo;Trong cuộc sống không thể thiếu 2 chữ đạo đức,
            <br className="hidden sm:block" /> trong kinh doanh cũng không thể thiếu 2 chữ đạo đức&rdquo;
          </p>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#products" className="btn-gold text-base">
              Khám phá sản phẩm
            </a>
            <a href="#story" className="btn-outline-gold text-base">
              Câu chuyện thương hiệu
            </a>
          </div>
        </ScrollReveal>

        {/* Scroll indicator */}
        <ScrollReveal delay={600}>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-warm-gray text-xs tracking-widest uppercase">Cuộn xuống</span>
            <div className="w-5 h-8 border border-warm-gray/40 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-gold rounded-full mt-1.5 animate-[fade-up_1.5s_ease-in-out_infinite]" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
