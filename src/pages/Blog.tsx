import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { 
  ChevronRight, Search, Calendar, Clock, ArrowRight,
  Monitor, Laptop, Settings, BarChart
} from "lucide-react";

const categories = [
  { id: "all", name: "Tất cả", icon: BarChart },
  { id: "windows", name: "Windows", icon: Monitor },
  { id: "macos", name: "macOS", icon: Laptop },
  { id: "optimize", name: "Tối ưu máy", icon: Settings },
  { id: "hardware", name: "Linh kiện", icon: BarChart },
];

const posts = [
  {
    id: 1,
    title: "10 cách tăng tốc Windows 11 hiệu quả nhất 2024",
    category: "windows",
    date: "20/12/2024",
    readTime: "8 phút",
    excerpt: "Hướng dẫn chi tiết các phương pháp tối ưu Windows 11 giúp máy tính chạy mượt mà hơn, từ cài đặt cơ bản đến các thủ thuật nâng cao.",
    featured: true,
  },
  {
    id: 2,
    title: "So sánh SSD NVMe vs SATA: Nên chọn loại nào?",
    category: "hardware",
    date: "18/12/2024",
    readTime: "6 phút",
    excerpt: "Phân tích chi tiết ưu nhược điểm của hai loại SSD phổ biến nhất hiện nay để giúp bạn đưa ra lựa chọn phù hợp với nhu cầu.",
    featured: true,
  },
  {
    id: 3,
    title: "Khắc phục lỗi CPU 100% trên Windows 10/11",
    category: "windows",
    date: "15/12/2024",
    readTime: "5 phút",
    excerpt: "Nguyên nhân và cách sửa lỗi CPU chạy 100% liên tục khiến máy tính bị chậm, đơ. Các giải pháp từ cơ bản đến nâng cao.",
    featured: false,
  },
  {
    id: 4,
    title: "Cách cài macOS Sonoma cho Macbook từ USB",
    category: "macos",
    date: "12/12/2024",
    readTime: "10 phút",
    excerpt: "Hướng dẫn chi tiết từng bước tạo USB cài macOS Sonoma và cài đặt lại hệ điều hành cho Macbook một cách an toàn.",
    featured: false,
  },
  {
    id: 5,
    title: "Top 10 phần mềm dọn rác máy tính tốt nhất 2024",
    category: "optimize",
    date: "10/12/2024",
    readTime: "7 phút",
    excerpt: "Tổng hợp các phần mềm dọn dẹp, tối ưu máy tính được đánh giá cao nhất, giúp giải phóng dung lượng và tăng tốc hệ thống.",
    featured: false,
  },
  {
    id: 6,
    title: "Hướng dẫn nâng cấp RAM laptop đúng cách",
    category: "hardware",
    date: "08/12/2024",
    readTime: "6 phút",
    excerpt: "Tất tần tật về việc nâng cấp RAM laptop: kiểm tra tương thích, chọn RAM phù hợp, và hướng dẫn lắp đặt từng bước.",
    featured: false,
  },
  {
    id: 7,
    title: "Sửa lỗi Wifi không kết nối được trên Windows",
    category: "windows",
    date: "05/12/2024",
    readTime: "5 phút",
    excerpt: "Tổng hợp các nguyên nhân và cách khắc phục lỗi laptop không bắt được wifi, mất kết nối internet trên Windows 10/11.",
    featured: false,
  },
  {
    id: 8,
    title: "Cách tối ưu macOS cho máy chạy mượt hơn",
    category: "macos",
    date: "02/12/2024",
    readTime: "8 phút",
    excerpt: "Các mẹo và thủ thuật giúp tối ưu hiệu suất macOS, từ quản lý bộ nhớ đến dọn dẹp file rác và tối ưu startup.",
    featured: false,
  },
];

const categoryNames: Record<string, string> = {
  windows: "Windows",
  macos: "macOS",
  optimize: "Tối ưu máy",
  hardware: "Linh kiện",
};

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = posts.filter((post) => post.featured);

  return (
    <Layout>
      {/* Header */}
      <section className="pt-24 pb-12 bg-muted/50">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-primary">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Blog & Thủ thuật</span>
          </div>
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Blog & Thủ thuật
            </h1>
            <p className="text-muted-foreground">
              Chia sẻ kinh nghiệm, thủ thuật máy tính, hướng dẫn sửa lỗi và so sánh linh kiện từ đội ngũ kỹ thuật chuyên nghiệp.
            </p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-12 bg-background">
        <div className="container">
          <h2 className="text-xl font-semibold text-foreground mb-6">Bài viết nổi bật</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row"
              >
                <div className="md:w-48 h-40 md:h-auto bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                  <Monitor className="w-12 h-12 text-primary/30" />
                </div>
                <div className="p-6 flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">
                      {categoryNames[post.category]}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <Link
                    to="#"
                    className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all"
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

      {/* All Posts */}
      <section className="py-12 bg-muted/50">
        <div className="container">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border"
                  }`}
                >
                  <category.icon className="w-4 h-4" />
                  {category.name}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm bài viết..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              />
            </div>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="h-40 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <Monitor className="w-12 h-12 text-primary/30" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">
                      {categoryNames[post.category]}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                    <Link
                      to="#"
                      className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all"
                    >
                      Đọc tiếp
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">Không tìm thấy bài viết nào phù hợp.</p>
            </div>
          )}

          {/* Load More */}
          {filteredPosts.length > 0 && (
            <div className="text-center mt-10">
              <Button variant="outline" size="lg">
                Xem thêm bài viết
              </Button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
