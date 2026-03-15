import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function StorySection() {
  return (
    <section id="story" className="relative py-28 md:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800" />
      <div className="orb orb-champagne w-[500px] h-[500px] top-0 -left-40 animate-[float_10s_ease-in-out_infinite]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <ScrollReveal>
            <div className="relative">
              <div className="glass-card rounded-3xl overflow-hidden">
                <Image
                  src="/images/founder.png"
                  alt="Doanh nhân Huỳnh Văn Bé - Người sáng lập Muối Sấy Ngọc Yến"
                  width={600}
                  height={700}
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-4 md:right-8 glass-strong rounded-2xl p-5 animate-[float_6s_ease-in-out_infinite]">
                <p className="text-gold font-(family-name:--font-playfair) text-3xl font-bold">2006</p>
                <p className="text-warm-gray text-xs mt-1">Năm thành lập</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <div>
            <ScrollReveal>
              <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
                Câu chuyện thương hiệu
              </span>
              <h2 className="font-(family-name:--font-playfair) text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-cream leading-tight">
                Viên kim cương
                <br />
                <span className="text-gradient-gold">của người nghèo</span>
              </h2>
              <div className="gold-divider mb-8" />
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <p className="text-cream/80 text-base leading-relaxed mb-5">
                Doanh nhân <strong className="text-champagne">Huỳnh Văn Bé</strong> — thường được gọi là
                &ldquo;Ông Ba Muối Sấy&rdquo; — khởi nghiệp từ năm 2006 tại huyện Thanh Bình, tỉnh Đồng Tháp.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="text-warm-gray text-sm leading-relaxed mb-5">
                Vượt qua nhiều khó khăn, ông xây dựng thương hiệu dựa trên triết lý giúp đỡ cộng đồng
                và chia sẻ thành quả với người nghèo. Lấy chất lượng và đạo đức làm kim chỉ nam,
                coi khách hàng là trung tâm.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="glass-card p-6 mt-8">
                <h3 className="text-gold font-(family-name:--font-playfair) text-lg font-semibold mb-3">
                  Tầm nhìn & Sứ mệnh
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-1 flex-shrink-0 bg-gradient-to-b from-gold to-transparent rounded-full" />
                    <div>
                      <p className="text-champagne text-xs font-semibold uppercase tracking-wider mb-1">Sứ mệnh</p>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        Lành mạnh hóa thị trường thực phẩm — &ldquo;Ăn thức ăn lành mạnh giúp bạn hạnh phúc hơn!&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1 flex-shrink-0 bg-gradient-to-b from-gold to-transparent rounded-full" />
                    <div>
                      <p className="text-champagne text-xs font-semibold uppercase tracking-wider mb-1">Tầm nhìn</p>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        Trở thành nhà cung cấp gia vị uy tín và chất lượng hàng đầu tại Việt Nam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
