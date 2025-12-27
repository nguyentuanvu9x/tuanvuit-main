import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { 
  ChevronRight, Phone, Mail, MapPin, Clock,
  Send, MessageCircle, Facebook, ArrowRight
} from "lucide-react";

export default function LienHe() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Gửi yêu cầu thành công!",
      description: "Chúng tôi sẽ liên hệ lại trong vòng 15 phút.",
    });

    setFormData({
      name: "",
      phone: "",
      email: "",
      service: "",
      message: "",
    });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Layout>
      {/* Header */}
      <section className="pt-24 pb-12 bg-muted/50">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-primary">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Liên hệ</span>
          </div>
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Liên hệ với chúng tôi
            </h1>
            <p className="text-muted-foreground">
              Cần hỗ trợ kỹ thuật? Liên hệ ngay để được tư vấn miễn phí và kết nối với kỹ thuật viên trong vòng 15 phút.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="text-xl font-semibold text-foreground mb-6">Thông tin liên hệ</h2>
                
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Hotline</p>
                      <a href="tel:0906295793" className="text-muted-foreground hover:text-primary transition-colors">
                        0906 295 793
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">Hoạt động 24/7</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Email</p>
                      <a href="mailto:contact@tuanvuit.vn" className="text-muted-foreground hover:text-primary transition-colors">
                        contact@tuanvuit.vn
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Địa chỉ</p>
                      <p className="text-muted-foreground">
                        123 Đường ABC, Quận 1<br />
                        TP. Hồ Chí Minh, Việt Nam
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground mb-1">Giờ làm việc</p>
                      <p className="text-muted-foreground">
                        Thứ 2 - Chủ nhật: 8:00 - 22:00<br />
                        <span className="text-primary font-medium">Hỗ trợ từ xa: 24/7</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">Liên hệ nhanh</h3>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://zalo.me/0906295793"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-xl bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-medium text-sm">Zalo</span>
                  </a>
                  <a
                    href="https://m.me/techfix"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-xl bg-blue-600/10 text-blue-700 hover:bg-blue-600/20 transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                    <span className="font-medium text-sm">Messenger</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                <h2 className="text-xl font-semibold text-foreground mb-2">Gửi yêu cầu hỗ trợ</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Điền thông tin bên dưới, chúng tôi sẽ liên hệ lại trong vòng 15 phút
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Họ và tên <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="Nhập họ và tên"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Số điện thoại <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="Nhập số điện thoại"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="Nhập email (không bắt buộc)"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                      Dịch vụ cần hỗ trợ <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    >
                      <option value="">Chọn dịch vụ</option>
                      <option value="cai-windows">Cài Windows 10/11</option>
                      <option value="cai-macos">Cài macOS</option>
                      <option value="sua-may-cham">Sửa lỗi máy chậm</option>
                      <option value="sua-loi-mang">Sửa lỗi mạng</option>
                      <option value="sao-luu">Sao lưu & khôi phục</option>
                      <option value="toi-uu">Tối ưu hệ thống</option>
                      <option value="linh-kien">Tư vấn linh kiện</option>
                      <option value="khac">Khác</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Mô tả vấn đề <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      placeholder="Mô tả chi tiết vấn đề bạn đang gặp phải..."
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="accent"
                    size="lg"
                    className="w-full gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Đang gửi..."
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Gửi yêu cầu hỗ trợ
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-hero">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">
              Cần hỗ trợ gấp?
            </h2>
            <p className="text-primary-foreground/80">
              Gọi ngay hotline để được kết nối với kỹ thuật viên trong vài phút
            </p>
            <Button variant="accent" size="xl" asChild>
              <a href="tel:0906295793" className="gap-2">
                <Phone className="w-5 h-5" />
                Gọi: 0906 295 793
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
