import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <img 
                src={logo} 
                alt="Tuấn Vũ IT Logo" 
                className="h-14 w-auto object-contain bg-background rounded-lg p-1"
              />
            </Link>
            <p className="text-sm text-background/70 leading-relaxed">
              Sửa lỗi máy tính từ xa – Nhanh, chuẩn, tiết kiệm. Cung cấp linh kiện máy tính chính hãng, dịch vụ IT chuyên nghiệp với 10 năm kinh nghiệm.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-background mb-4">Liên kết nhanh</h3>
            <ul className="space-y-2">
              {[
                { name: "Trang chủ", href: "/" },
                { name: "Linh kiện máy tính", href: "/linh-kien" },
                { name: "Dịch vụ IT từ xa", href: "/dich-vu" },
                { name: "Blog thủ thuật", href: "/blog" },
                { name: "Giới thiệu", href: "/gioi-thieu" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-background mb-4">Dịch vụ</h3>
            <ul className="space-y-2">
              {[
                "Cài Windows 10/11",
                "Cài macOS",
                "Sửa lỗi máy chậm",
                "Tối ưu hệ thống",
                "Sao lưu & khôi phục",
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm text-background/70">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-background mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-background">Hotline</p>
                  <a href="tel:0906295793" className="text-sm text-background/70 hover:text-primary transition-colors">
                    0906 295 793
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-background">Email</p>
                  <a href="mailto:contact@tuanvuit.vn" className="text-sm text-background/70 hover:text-primary transition-colors">
                    contact@tuanvuit.vn
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-background">Địa chỉ</p>
                  <span className="text-sm text-background/70">TP. Hồ Chí Minh, Việt Nam</span>
                </div>
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-10 pt-6 text-center">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Tuấn Vũ IT - Computer Service. Bảo lưu mọi quyền.
          </p>
        </div>
      </div>
    </footer>
  );
}
