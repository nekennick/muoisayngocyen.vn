import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function CTASection() {
  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/product-usage.png"
          alt="Muối Sấy Ngọc Yến - Các cách sử dụng"
          fill
          className="object-cover"
          quality={85}
        />
        <div className="absolute inset-0 bg-dark-900/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-dark-900" />
      </div>

      {/* Decorative */}
      <div className="orb orb-gold w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="glass-strong rounded-3xl p-10 md:p-16">
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
              Đặt hàng ngay
            </span>
            <h2 className="font-(family-name:--font-playfair) text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-cream leading-tight">
              Trải nghiệm <br />
              <span className="text-gradient-gold">hương vị tuyệt hảo</span>
            </h2>
            <p className="text-warm-gray text-sm md:text-base mb-10 leading-relaxed max-w-lg mx-auto">
              Liên hệ ngay để đặt mua Muối Sấy Ngọc Yến chính hãng.
              Giao hàng tận nơi trên toàn quốc.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:0855335155"
                className="btn-gold text-base flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                0855 335 155
              </a>
              <a
                href="https://zalo.me/0855335155"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold text-base flex items-center gap-2"
              >
                Chat via Zalo
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
