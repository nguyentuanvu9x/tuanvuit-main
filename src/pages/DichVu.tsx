import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  Monitor, Laptop, Wrench, Wifi, Database, HardDrive,
  ChevronRight, ArrowRight, CheckCircle, Send, Users, Clock, Shield
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Cài Windows 10/11",
    description: "Cài đặt Windows bản quyền, cấu hình driver đầy đủ, tối ưu hệ thống sẵn sàng sử dụng.",
    features: ["Windows 10/11 bản quyền", "Driver đầy đủ", "Office & phần mềm cơ bản", "Tối ưu hiệu suất"],
    price: "200.000đ",
  },
  {
    icon: Laptop,
    title: "Cài macOS",
    description: "Cài đặt macOS cho Macbook, khôi phục hệ thống Apple, sao lưu dữ liệu an toàn.",
    features: ["macOS mới nhất", "Khôi phục từ Time Machine", "Sao lưu dữ liệu", "Cài đặt ứng dụng"],
    price: "300.000đ",
  },
  {
    icon: Wrench,
    title: "Sửa lỗi máy chậm",
    description: "Khắc phục tình trạng máy tính chạy chậm, đơ, CPU 100%, RAM đầy, ổ cứng full.",
    features: ["Phân tích nguyên nhân", "Dọn rác hệ thống", "Tối ưu startup", "Kiểm tra phần cứng"],
    price: "150.000đ",
  },
  {
    icon: Wifi,
    title: "Sửa lỗi mạng",
    description: "Khắc phục lỗi không có internet, wifi yếu, mất kết nối, DNS, IP conflict.",
    features: ["Chuẩn đoán lỗi mạng", "Cấu hình router", "Sửa lỗi DNS/IP", "Tối ưu tốc độ"],
    price: "100.000đ",
  },
  {
    icon: Database,
    title: "Sao lưu & khôi phục",
    description: "Sao lưu dữ liệu quan trọng, khôi phục dữ liệu đã mất, backup hệ thống.",
    features: ["Backup toàn bộ dữ liệu", "Khôi phục file đã xóa", "Clone ổ cứng", "Backup cloud"],
    price: "200.000đ",
  },
  {
    icon: HardDrive,
    title: "Tối ưu hệ thống",
    description: "Dọn dẹp, tối ưu Windows/macOS chạy mượt mà, tăng tốc khởi động, giảm lag.",
    features: ["Dọn file rác", "Tối ưu Registry", "Gỡ bloatware", "Defrag ổ cứng"],
    price: "150.000đ",
  },
];

const processSteps = [
  {
    step: 1,
    icon: Send,
    title: "Gửi yêu cầu",
    description: "Mô tả vấn đề bạn gặp phải qua form liên hệ hoặc hotline/Zalo",
  },
  {
    step: 2,
    icon: Users,
    title: "Kỹ thuật liên hệ",
    description: "Đội ngũ kỹ thuật sẽ liên hệ lại trong vòng 15 phút để tư vấn",
  },
  {
    step: 3,
    icon: Monitor,
    title: "Kết nối từ xa",
    description: "Kết nối remote vào máy tính của bạn để tiến hành sửa chữa",
  },
  {
    step: 4,
    icon: Shield,
    title: "Hoàn tất & bảo hành",
    description: "Xác nhận hoàn thành, thanh toán và bảo hành 30 ngày",
  },
];

export default function DichVu() {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-24 pb-16 gradient-hero">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-4">
            <Link to="/" className="hover:text-primary-foreground">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary-foreground">Dịch vụ IT từ xa</span>
          </div>
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Dịch vụ IT từ xa
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-6">
              Sửa lỗi máy tính từ xa – Nhanh, chuẩn, tiết kiệm. Không cần mang máy đi xa, 
              chỉ cần kết nối internet là xong!
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link to="/lien-he" className="gap-2">
                Yêu cầu hỗ trợ ngay
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Quy trình làm việc
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              4 bước đơn giản
            </h2>
            <p className="text-muted-foreground">
              Quy trình hỗ trợ nhanh chóng, chuyên nghiệp, minh bạch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item, index) => (
              <div
                key={item.step}
                className="relative p-6 rounded-2xl bg-card border border-border text-center group hover:shadow-lg transition-all duration-300"
              >
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                )}
                <div className="w-16 h-16 mx-auto rounded-full gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-shadow duration-300">
                  <item.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Dịch vụ của chúng tôi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Bảng giá dịch vụ
            </h2>
            <p className="text-muted-foreground">
              Giá cố định, không phát sinh. Thanh toán sau khi hoàn thành công việc.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl hover:border-primary/30 transition-all duration-300"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center group-hover:shadow-glow transition-shadow duration-300">
                      <service.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-primary">{service.price}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full" asChild>
                    <Link to="/lien-he">Đặt dịch vụ</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Cần hỗ trợ gấp?
              </h2>
              <p className="text-muted-foreground">
                Liên hệ ngay hotline để được kết nối với kỹ thuật viên trong vòng 15 phút
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="accent" size="lg" asChild>
                <a href="tel:0123456789" className="gap-2">
                  <Clock className="w-5 h-5" />
                  Gọi: 0123 456 789
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/lien-he">Gửi yêu cầu</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
