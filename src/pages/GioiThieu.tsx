import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  ChevronRight, ArrowRight, CheckCircle, Award, Clock, Shield,
  Target, Heart, Zap, User, Monitor, Laptop, Wifi, Wrench, Star
} from "lucide-react";

const stats = [
  { number: "10+", label: "Năm kinh nghiệm" },
  { number: "2000+", label: "Khách hàng tin tưởng" },
  { number: "98%", label: "Đánh giá hài lòng" },
  { number: "24/7", label: "Hỗ trợ liên tục" },
];

const values = [
  {
    icon: Target,
    title: "Chuyên nghiệp",
    description: "Được đào tạo bài bản, cập nhật công nghệ mới nhất liên tục",
  },
  {
    icon: Heart,
    title: "Tận tâm",
    description: "Luôn đặt lợi ích khách hàng lên hàng đầu, hỗ trợ nhiệt tình",
  },
  {
    icon: Zap,
    title: "Nhanh chóng",
    description: "Phản hồi trong 15 phút, xử lý vấn đề nhanh gọn, tiết kiệm thời gian",
  },
  {
    icon: Shield,
    title: "Uy tín",
    description: "Cam kết bảo hành, giá cả minh bạch, không phát sinh chi phí",
  },
];

const skills = [
  { name: "Windows 10/11", icon: Monitor },
  { name: "macOS", icon: Laptop },
  { name: "Networking", icon: Wifi },
  { name: "Hardware", icon: Wrench },
];

export default function GioiThieu() {
  return (
    <Layout>
      {/* Header */}
      <section className="pt-24 pb-16 gradient-hero">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-4">
            <Link to="/" className="hover:text-primary-foreground">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-primary-foreground">Giới thiệu</span>
          </div>
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
              Về Tuấn Vũ IT
            </h1>
            <p className="text-lg text-primary-foreground/80">
              Kỹ thuật viên IT chuyên nghiệp với sứ mệnh mang đến dịch vụ nhanh chóng, 
              chất lượng và tiết kiệm nhất cho người dùng Việt Nam.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-2xl bg-card border border-border">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
              <div className="w-32 h-32 rounded-full gradient-primary flex items-center justify-center shrink-0 shadow-glow">
                <User className="w-16 h-16 text-primary-foreground" />
              </div>
              <div className="text-center md:text-left">
                <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                  Kỹ thuật viên IT
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  Tuấn Vũ
                </h2>
                <p className="text-lg text-muted-foreground">
                  10+ năm kinh nghiệm trong lĩnh vực IT
                </p>
              </div>
            </div>

            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p className="text-lg leading-relaxed">
                Xin chào! Tôi là <strong className="text-foreground">Tuấn Vũ</strong>, một kỹ thuật viên IT với hơn 
                <strong className="text-primary"> 10 năm kinh nghiệm</strong> trong lĩnh vực sửa chữa máy tính, 
                cài đặt hệ điều hành và tư vấn linh kiện.
              </p>
              <p className="text-lg leading-relaxed">
                Sau nhiều năm làm việc, tôi nhận thấy nhiều khách hàng gặp khó khăn khi máy tính bị lỗi: 
                phải mang máy đi xa, chờ đợi nhiều ngày, chi phí không minh bạch. Vì vậy, tôi quyết định 
                cung cấp dịch vụ <strong className="text-foreground">hỗ trợ IT từ xa</strong> - giúp khách hàng 
                tiết kiệm thời gian và chi phí tối đa.
              </p>
              <p className="text-lg leading-relaxed">
                Với phương châm <em>"Nhanh - Chuẩn - Tiết kiệm"</em>, tôi cam kết mang đến dịch vụ 
                chất lượng cao với giá cả hợp lý. Mỗi khách hàng đều được tư vấn tận tình và bảo hành 
                30 ngày cho mọi dịch vụ.
              </p>
            </div>

            {/* Skills */}
            <div className="mt-10 p-6 rounded-2xl bg-card border border-border">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                Chuyên môn
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary"
                  >
                    <skill.icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Giá trị cốt lõi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Điều tôi theo đuổi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Sẵn sàng hỗ trợ bạn!
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Liên hệ ngay để được tư vấn miễn phí và trải nghiệm dịch vụ IT chuyên nghiệp
            </p>
            <Button variant="accent" size="lg" asChild>
              <Link to="/lien-he" className="gap-2">
                Liên hệ ngay
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
