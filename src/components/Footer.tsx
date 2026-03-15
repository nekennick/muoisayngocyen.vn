import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-glass-border">
      <div className="bg-dark-800">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand */}
            <div>
              <Link href="#hero" className="flex items-center gap-3 mb-5 cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center">
                  <span className="text-dark-900 font-bold text-lg font-(family-name:--font-playfair)">N</span>
                </div>
                <div>
                  <h3 className="text-cream text-sm font-semibold tracking-wider uppercase">
                    Ngọc Yến
                  </h3>
                  <p className="text-gold text-[10px] tracking-[0.2em] uppercase">
                    Vua Muối Sấy
                  </p>
                </div>
              </Link>
              <p className="text-warm-gray text-sm leading-relaxed">
                Hương vị tuyệt hảo cho từng bữa ăn. Sản phẩm gia vị cao cấp từ Đồng Tháp.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-cream font-semibold text-sm uppercase tracking-wider mb-5">
                Liên hệ
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gold mt-0.5 flex-shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                  <span className="text-warm-gray text-sm leading-relaxed">
                    272 Huỳnh Thúc Kháng, Phường Cao Lãnh, tỉnh Đồng Tháp
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gold flex-shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                  <a href="tel:0855335155" className="text-warm-gray text-sm hover:text-gold transition-colors cursor-pointer">
                    0855 335 155 (Anh Khoa)
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-cream font-semibold text-sm uppercase tracking-wider mb-5">
                Khám phá
              </h3>
              <ul className="space-y-3">
                {[
                  { href: "#products", label: "Sản phẩm" },
                  { href: "#story", label: "Câu chuyện" },
                  { href: "#awards", label: "Giải thưởng" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-warm-gray text-sm hover:text-gold transition-colors cursor-pointer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-glass-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-warm-gray/60 text-xs">
              &copy; {new Date().getFullYear()} Đại lý Muối Sấy Ngọc Yến tại Đồng Tháp. All rights reserved.
            </p>
            <p className="text-warm-gray/40 text-xs">
              Hotline / Zalo: 0855 335 155
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
