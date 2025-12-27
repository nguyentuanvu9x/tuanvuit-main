import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/layout/Layout";
import { 
  Monitor, Cpu, HardDrive, Wifi, Shield, Clock, 
  CheckCircle, ArrowRight, Wrench, Laptop, 
  Settings, Database, ChevronRight, Star, User
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
  {
    icon: Monitor,
    title: "Cài Windows 10/11",
    description: "Cài đặt hệ điều hành Windows chính hãng, tối ưu driver đầy đủ",
  },
  {
    icon: Laptop,
    title: "Cài macOS",
    description: "Cài đặt macOS cho Macbook, khôi phục hệ thống Apple",
  },
  {
    icon: Wrench,
    title: "Sửa lỗi máy chậm",
    description: "Khắc phục máy chậm, CPU 100%, RAM đầy, ổ cứng yếu",
  },
  {
    icon: Wifi,
    title: "Sửa lỗi mạng",
    description: "Khắc phục lỗi không có internet, wifi yếu, mất kết nối",
  },
];

const categories = [
  { name: "CPU", icon: Cpu, count: 45, color: "from-blue-500 to-cyan-400" },
  { name: "RAM", icon: Database, count: 32, color: "from-emerald-500 to-teal-400" },
  { name: "SSD/HDD", icon: HardDrive, count: 28, color: "from-orange-500 to-amber-400" },
  { name: "VGA", icon: Monitor, count: 24, color: "from-rose-500 to-pink-400" },
  { name: "Laptop", icon: Laptop, count: 56, color: "from-indigo-500 to-violet-400" },
  { name: "Phụ kiện", icon: Settings, count: 120, color: "from-slate-500 to-gray-400" },
];

const commitments = [
  { icon: Shield, title: "Bảo hành 30 ngày", description: "Cam kết hỗ trợ sau dịch vụ" },
  { icon: Clock, title: "Phản hồi nhanh", description: "Kết nối trong 15 phút" },
  { icon: CheckCircle, title: "100% chính hãng", description: "Linh kiện có nguồn gốc rõ ràng" },
  { icon: Star, title: "10 năm kinh nghiệm", description: "Kỹ thuật viên chuyên nghiệp" },
];

const blogPosts = [
  {
    title: "10 cách tăng tốc Windows 11 hiệu quả nhất 2024",
    category: "Windows",
    date: "20/12/2024",
    excerpt: "Hướng dẫn chi tiết các phương pháp tối ưu Windows 11 giúp máy tính chạy mượt mà hơn...",
  },
  {
    title: "So sánh SSD NVMe vs SATA: Nên chọn loại nào?",
    category: "Linh kiện",
    date: "18/12/2024",
    excerpt: "Phân tích ưu nhược điểm của hai loại SSD phổ biến nhất hiện nay để giúp bạn đưa ra lựa chọn...",
  },
  {
    title: "Khắc phục lỗi CPU 100% trên Windows 10/11",
    category: "Thủ thuật",
    date: "15/12/2024",
    excerpt: "Nguyên nhân và cách sửa lỗi CPU chạy 100% liên tục khiến máy tính bị chậm, đơ...",
  },
];

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section 
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 50%, rgba(14, 116, 144, 0.85) 100%), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20" />
        
        <div className="container relative z-10 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-5 py-2 text-sm text-primary-foreground/90">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Hỗ trợ từ xa 24/7 • 10 năm kinh nghiệm
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Linh kiện máy tính chính hãng
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Sửa lỗi từ xa nhanh chóng
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
              Tuấn Vũ IT - Kỹ thuật viên với 10 năm kinh nghiệm. Hỗ trợ nhanh chóng, 
              tiết kiệm chi phí, không cần mang máy đi xa.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button variant="accent" size="xl" asChild>
                <Link to="/lien-he" className="gap-2">
                  Yêu cầu hỗ trợ ngay
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/linh-kien">Xem linh kiện</Link>
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-8 pt-8 text-primary-foreground/70 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Bảo hành 30 ngày</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Hỗ trợ từ xa</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>Linh kiện chính hãng</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Quick Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-card rounded-3xl border border-border p-8 shadow-lg">
            <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center shrink-0 shadow-glow">
              <User className="w-12 h-12 text-primary-foreground" />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-foreground mb-2">Xin chào, tôi là Tuấn Vũ</h2>
              <p className="text-muted-foreground leading-relaxed">
                Với <strong className="text-primary">10 năm kinh nghiệm</strong> trong lĩnh vực IT, tôi chuyên cung cấp dịch vụ sửa chữa máy tính từ xa, 
                cài đặt hệ điều hành và tư vấn linh kiện máy tính chính hãng. Cam kết mang đến dịch vụ nhanh chóng, 
                chất lượng và giá cả hợp lý nhất.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Dịch vụ IT từ xa
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Dịch vụ nổi bật
            </h2>
            <p className="text-muted-foreground">
              Hỗ trợ kỹ thuật chuyên nghiệp, kết nối từ xa nhanh chóng, tiết kiệm thời gian và chi phí
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:shadow-glow transition-shadow duration-300">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/dich-vu" className="gap-2">
                Xem tất cả dịch vụ
                <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Linh kiện máy tính
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Danh mục sản phẩm
            </h2>
            <p className="text-muted-foreground">
              Linh kiện chính hãng, đa dạng mẫu mã, giá cả cạnh tranh
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to={`/linh-kien?category=${category.name}`}
                className="group p-5 rounded-2xl bg-card border border-border hover:border-transparent hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} sản phẩm</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments Section */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Vì sao chọn Tuấn Vũ IT
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Cam kết uy tín
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commitments.map((item, index) => (
              <div
                key={item.title}
                className="text-center p-6"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Blog & Thủ thuật
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Bài viết mới nhất
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link to="/blog" className="gap-2">
                Xem tất cả
                <ChevronRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <article
                key={post.title}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <Monitor className="w-16 h-16 text-primary/30" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 hover:gap-2 transition-all"
                  >
                    Đọc tiếp
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 gradient-hero">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
              Cần hỗ trợ kỹ thuật?
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Liên hệ ngay để được tư vấn miễn phí và kết nối hỗ trợ từ xa nhanh chóng!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button variant="accent" size="xl" asChild>
                <Link to="/lien-he" className="gap-2">
                  Liên hệ ngay
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:0123456789">Gọi: 0123 456 789</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
