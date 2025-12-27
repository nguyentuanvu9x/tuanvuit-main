import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ProductDetailModal } from "@/components/ProductDetailModal";
import { 
  Cpu, HardDrive, Database, Monitor, Laptop, Settings,
  Filter, Grid, List, Search, ShoppingCart, Eye, ChevronRight,
  Fan, Zap, Box, Thermometer
} from "lucide-react";

// Import product images - Real product photos
import cpuI5_13400F from "@/assets/products/cpu-i5-13400f.png";
import cpuI5_14600KF from "@/assets/products/cpu-i5-14600kf.png";
import cpuI7_14700KF from "@/assets/products/cpu-i7-14700kf.png";
import cpuUltra9_285K from "@/assets/products/cpu-ultra9-285k.png";
import cpuRyzen7_7800X3D from "@/assets/products/cpu-ryzen7-7800x3d.png";
import cpuRyzen9_7950X from "@/assets/products/cpu-ryzen9-7950x.png";
import cpuI9_14900KF from "@/assets/products/cpu-i9-14900kf.png";
import cpuI9_11900K from "@/assets/products/cpu-i9-11900k.png";
import ramKingstonFury from "@/assets/products/ram-kingston-fury.png";
import ramGskillTridentZ from "@/assets/products/ram-gskill-tridentz-neo.png";
import ramCorsairVengeance from "@/assets/products/ram-corsair-vengeance-ddr5.png";
import ramCorsairDominator from "@/assets/products/ram-corsair-dominator-ddr5.png";
import ramGskillZ5Neo from "@/assets/products/ram-gskill-tridentz5-neo-ddr5.png";
import ssdSamsung990Pro from "@/assets/products/ssd-samsung-990pro.png";
import ssdSamsung990Pro2TB from "@/assets/products/ssd-samsung-990pro-2tb.png";
import ssdWdBlack from "@/assets/products/ssd-wd-black.png";
import ssdKingstonNV2 from "@/assets/products/ssd-kingston-nv2.png";
import hddSeagateBarracuda from "@/assets/products/hdd-seagate-barracuda.png";
import vgaMsiRtx3050 from "@/assets/products/vga-msi-rtx3050.png";
import vgaGigabyteRtx4060 from "@/assets/products/vga-gigabyte-rtx4060.png";
import vgaAsusRtx4060Ti from "@/assets/products/vga-asus-rtx4060ti.png";
import vgaColorfulRtx3050 from "@/assets/products/vga-colorful-rtx3050.png";
import vgaColorfulRtx5070White from "@/assets/products/vga-colorful-rtx5070-white.png";
import vgaColorfulRtx5070Ti from "@/assets/products/vga-colorful-rtx5070ti.png";
import vgaInno3dRtx5080 from "@/assets/products/vga-inno3d-rtx5080.png";
import vgaLeadtekRtx4500 from "@/assets/products/vga-leadtek-rtx4500.png";
import mbGigabyteB760M from "@/assets/products/mb-gigabyte-b760m.png";
import mbMsiZ790 from "@/assets/products/mb-msi-z790.png";
import mbAsusRogZ790 from "@/assets/products/mb-asus-rog-z790.png";
import mbGigabyteB650M from "@/assets/products/mb-gigabyte-b650m.png";
import psuCorsairRm850e from "@/assets/products/psu-corsair-rm850e.png";
import psuCorsairRm1000x from "@/assets/products/psu-corsair-rm1000x.png";
import psuSeasonicGx850 from "@/assets/products/psu-seasonic-gx850.png";
import psuDeepcoolPx1000g from "@/assets/products/psu-deepcool-px1000g.png";
import coolingCorsairNautilus from "@/assets/products/cooling-corsair-nautilus-240.png";
import coolingNzxtKraken from "@/assets/products/cooling-nzxt-kraken-360.png";
import coolingDeepcoolAk620 from "@/assets/products/cooling-deepcool-ak620.png";
import coolingCorsairH150i from "@/assets/products/cooling-corsair-h150i.png";
import caseNzxt from "@/assets/products/case-nzxt-h6.png";
import caseLianliO11 from "@/assets/products/case-lianli-o11.png";
import caseCorsair4000d from "@/assets/products/case-corsair-4000d.png";
import accLogitechMx from "@/assets/products/acc-logitech-mx.png";
import accRazerDeathadder from "@/assets/products/acc-razer-deathadder.png";
import accKeychronQ1 from "@/assets/products/acc-keychron-q1.png";
import accJblTune520bt from "@/assets/products/acc-jbl-tune520bt.png";
import accMchoseS9pro1 from "@/assets/products/acc-mchose-s9pro-1.png";
import accMchoseS9pro2 from "@/assets/products/acc-mchose-s9pro-2.png";
import accMchoseS9pro3 from "@/assets/products/acc-mchose-s9pro-3.png";
import accMchoseS9pro4 from "@/assets/products/acc-mchose-s9pro-4.png";
import accMchoseS9pro5 from "@/assets/products/acc-mchose-s9pro-5.png";

const categories = [
  { id: "all", name: "Tất cả", icon: Grid },
  { id: "cpu", name: "CPU", icon: Cpu },
  { id: "ram", name: "RAM", icon: Database },
  { id: "ssd", name: "SSD/HDD", icon: HardDrive },
  { id: "vga", name: "VGA", icon: Monitor },
  { id: "mainboard", name: "Mainboard", icon: Settings },
  { id: "psu", name: "Nguồn PSU", icon: Zap },
  { id: "cooling", name: "Tản nhiệt", icon: Thermometer },
  { id: "case", name: "Vỏ case", icon: Box },
  { id: "accessories", name: "Phụ kiện", icon: Fan },
];

// Giá bán lẻ tham khảo từ Hacom, Hoàng Hà PC - Cập nhật 12/2024
const products = [
  // === CPU ===
  { id: 1, name: "Intel Core i5-13400F Box", category: "cpu", price: 5290000, originalPrice: 5790000, image: cpuI5_13400F, specs: ["10 Cores / 16 Threads", "2.5GHz - 4.6GHz", "Socket LGA 1700", "65W TDP"], inStock: true },
  { id: 2, name: "Intel Core i5-14600KF Box", category: "cpu", price: 7950000, originalPrice: 8490000, image: cpuI5_14600KF, specs: ["14 Cores / 20 Threads", "Up to 5.3GHz", "Socket LGA 1700", "125W TDP"], inStock: true },
  { id: 3, name: "Intel Core i7-14700KF Box", category: "cpu", price: 8890000, originalPrice: 9590000, image: cpuI7_14700KF, specs: ["20 Cores / 28 Threads", "Up to 5.6GHz", "Socket LGA 1700", "125W TDP"], inStock: true },
  { id: 4, name: "Intel Core Ultra 9 285K", category: "cpu", price: 17990000, originalPrice: 19990000, image: cpuUltra9_285K, specs: ["24 Cores / 24 Threads", "Up to 5.7GHz", "Socket LGA 1851", "Arrow Lake"], inStock: false, note: "Khan hàng" },
  { id: 5, name: "AMD Ryzen 7 7800X3D", category: "cpu", price: 10990000, originalPrice: 11990000, image: cpuRyzen7_7800X3D, specs: ["8 Cores / 16 Threads", "Up to 5.0GHz", "Socket AM5", "96MB 3D V-Cache"], inStock: true },
  { id: 6, name: "AMD Ryzen 9 7950X", category: "cpu", price: 15990000, originalPrice: 17990000, image: cpuRyzen9_7950X, specs: ["16 Cores / 32 Threads", "Up to 5.7GHz", "Socket AM5", "170W TDP"], inStock: false, note: "Đang nhập hàng" },
  { id: 7, name: "Intel Core i9-14900KF Box", category: "cpu", price: 14990000, originalPrice: 16590000, image: cpuI9_14900KF, specs: ["24 Cores / 32 Threads", "Up to 6.0GHz", "Socket LGA 1700", "125W TDP"], inStock: true },
  { id: 8, name: "Intel Core i9-11900K Tray", category: "cpu", price: 9000000, originalPrice: null, image: cpuI9_11900K, specs: ["8 Cores / 16 Threads", "Up to 5.3GHz", "Socket LGA 1200", "BH 1 năm"], inStock: true, note: "Tray - Bảo hành 1 năm" },
  
  // === RAM - Giá tham khảo MemoryZone, Hacom 12/2024 (RAM DDR5 đang tăng giá mạnh) ===
  { id: 10, name: "Kingston Fury Beast 16GB DDR4-3200", category: "ram", price: 1290000, originalPrice: null, image: ramKingstonFury, specs: ["DDR4-3200MHz", "CL16", "1.35V", "Heatspreader"], inStock: true },
  { id: 18, name: "G.Skill Trident Z Neo RGB 32GB DDR4-3600 (F4-3600C18D-32GTZN)", category: "ram", price: 4600000, originalPrice: null, image: ramGskillTridentZ, specs: ["DDR4-3600MHz", "CL18", "2x16GB Kit", "RGB"], inStock: true, note: "Box trôi BH - BH chính hãng 1 năm" },
  { id: 11, name: "Corsair Vengeance RGB 32GB DDR5-6000 (2x16GB)", category: "ram", price: 7900000, originalPrice: 8500000, image: ramCorsairVengeance, specs: ["DDR5-6000MHz", "CL36", "2x16GB Kit", "RGB"], inStock: true, note: "Chỉ bán Build PC" },
  { id: 12, name: "Corsair Dominator Platinum RGB 32GB DDR5-5200 (2x16GB)", category: "ram", price: 7500000, originalPrice: 8200000, image: ramCorsairDominator, specs: ["DDR5-5200MHz", "CL40", "2x16GB Kit", "iCUE RGB"], inStock: true, note: "Chỉ bán Build PC" },
  { id: 13, name: "G.Skill Trident Z5 Neo RGB 32GB DDR5-6000 (2x16GB)", category: "ram", price: 8500000, originalPrice: 9200000, image: ramGskillZ5Neo, specs: ["DDR5-6000MHz", "CL36", "AMD EXPO", "2x16GB Kit"], inStock: true, note: "Chỉ bán Build PC" },
  { id: 14, name: "Corsair Dominator Platinum RGB 64GB DDR5-5200 (2x32GB)", category: "ram", price: 15000000, originalPrice: 16500000, image: ramCorsairDominator, specs: ["DDR5-5200MHz", "CL40", "2x32GB Kit", "iCUE RGB"], inStock: false, note: "Khan hàng" },
  { id: 15, name: "G.Skill Trident Z5 Neo RGB 64GB DDR5-6000 (2x32GB)", category: "ram", price: 17000000, originalPrice: 18500000, image: ramGskillZ5Neo, specs: ["DDR5-6000MHz", "CL36", "AMD EXPO", "2x32GB Kit"], inStock: true, note: "Chỉ bán Build PC" },
  { id: 16, name: "Corsair Dominator Platinum RGB 64GB DDR5-5600 (2x32GB)", category: "ram", price: 17000000, originalPrice: 18500000, image: ramCorsairDominator, specs: ["DDR5-5600MHz", "CL40", "2x32GB Kit", "iCUE RGB"], inStock: true, note: "Chỉ bán Build PC" },
  { id: 17, name: "G.Skill Trident Z5 Neo RGB 128GB DDR5-6000 (2x64GB)", category: "ram", price: 33000000, originalPrice: 36000000, image: ramGskillZ5Neo, specs: ["DDR5-6000MHz", "CL44", "AMD EXPO", "2x64GB Kit"], inStock: false, note: "Liên hệ đặt hàng" },

  // === SSD/HDD ===
  { id: 20, name: "Samsung 990 PRO 1TB", category: "ssd", price: 4190000, originalPrice: 4590000, image: ssdSamsung990Pro, specs: ["NVMe PCIe 4.0", "Đọc: 7450MB/s", "Ghi: 6900MB/s", "V-NAND MLC"], inStock: true },
  { id: 21, name: "Samsung 990 PRO 2TB", category: "ssd", price: 7490000, originalPrice: 7990000, image: ssdSamsung990Pro2TB, specs: ["NVMe PCIe 4.0", "Đọc: 7450MB/s", "Ghi: 6900MB/s", "V-NAND MLC"], inStock: true },
  { id: 22, name: "WD Black SN850X 1TB", category: "ssd", price: 3890000, originalPrice: 4290000, image: ssdWdBlack, specs: ["NVMe PCIe 4.0", "Đọc: 7300MB/s", "Ghi: 6300MB/s", "Game Mode 2.0"], inStock: true },
  { id: 23, name: "Kingston NV2 1TB", category: "ssd", price: 1890000, originalPrice: null, image: ssdKingstonNV2, specs: ["NVMe PCIe 4.0 x4", "Đọc: 3500MB/s", "Ghi: 2100MB/s", "M.2 2280"], inStock: true },
  { id: 24, name: "Seagate Barracuda 2TB HDD", category: "ssd", price: 1690000, originalPrice: null, image: hddSeagateBarracuda, specs: ["7200RPM", "256MB Cache", "SATA III", "3.5 inch"], inStock: true },

  // === VGA - Giá bán lẻ từ Hoàng Hà PC ===
  { id: 30, name: "MSI RTX 3050 VENTUS 2X 6G OC", category: "vga", price: 4990000, originalPrice: 5290000, image: vgaMsiRtx3050, specs: ["6GB GDDR6", "1492MHz Boost", "DLSS 2", "Ampere"], inStock: true },
  { id: 31, name: "Gigabyte RTX 4060 WINDFORCE OC 8G", category: "vga", price: 9290000, originalPrice: 9990000, image: vgaGigabyteRtx4060, specs: ["8GB GDDR6", "2475MHz Boost", "DLSS 3", "Ada Lovelace"], inStock: true },
  { id: 32, name: "ASUS DUAL RTX 4060 Ti 8GB OC", category: "vga", price: 12990000, originalPrice: 13990000, image: vgaAsusRtx4060Ti, specs: ["8GB GDDR6", "2580MHz Boost", "DLSS 3", "Axial-tech Fan"], inStock: true },
  { id: 33, name: "Colorful RTX 3050 NB DUO 6GB", category: "vga", price: 4790000, originalPrice: 5090000, image: vgaColorfulRtx3050, specs: ["6GB GDDR6", "1492MHz Boost", "DLSS 2", "Ampere"], inStock: true },
  { id: 34, name: "Colorful RTX 5070 ULTRA W OC 12GB", category: "vga", price: 18990000, originalPrice: 19990000, image: vgaColorfulRtx5070White, specs: ["12GB GDDR7", "2512MHz Boost", "DLSS 4", "Blackwell"], inStock: true },
  { id: 35, name: "Colorful RTX 5070 Ti NB EX 16GB", category: "vga", price: 26990000, originalPrice: 27990000, image: vgaColorfulRtx5070Ti, specs: ["16GB GDDR7", "2452MHz Boost", "DLSS 4", "Blackwell"], inStock: true },
  { id: 36, name: "INNO3D RTX 5080 X3 OC 16GB", category: "vga", price: 34990000, originalPrice: 36990000, image: vgaInno3dRtx5080, specs: ["16GB GDDR7", "2617MHz Boost", "DLSS 4", "Blackwell"], inStock: true },
  { id: 37, name: "LEADTEK RTX PRO 4500 Ada 24GB", category: "vga", price: 44990000, originalPrice: 49990000, image: vgaLeadtekRtx4500, specs: ["24GB GDDR6 ECC", "Workstation", "PCIe 4.0", "Blower Fan"], inStock: false, note: "Liên hệ đặt hàng" },

  // === Mainboard ===
  { id: 40, name: "Gigabyte B760M AORUS ELITE AX DDR5", category: "mainboard", price: 4990000, originalPrice: 5490000, image: mbGigabyteB760M, specs: ["Intel B760", "LGA 1700", "DDR5", "WiFi 6E"], inStock: true },
  { id: 41, name: "MSI PRO Z790-A MAX WIFI DDR5", category: "mainboard", price: 8290000, originalPrice: 8790000, image: mbMsiZ790, specs: ["Intel Z790", "LGA 1700", "DDR5", "WiFi 6E", "ATX"], inStock: true },
  { id: 42, name: "ASUS ROG STRIX Z790-F GAMING WIFI II", category: "mainboard", price: 13990000, originalPrice: 14990000, image: mbAsusRogZ790, specs: ["Intel Z790", "LGA 1700", "DDR5", "WiFi 7", "ATX"], inStock: true },
  { id: 43, name: "Gigabyte B650M AORUS ELITE AX", category: "mainboard", price: 5790000, originalPrice: 6290000, image: mbGigabyteB650M, specs: ["AMD B650", "AM5", "DDR5", "WiFi 6E", "M-ATX"], inStock: true },

  // === Nguồn PSU ===
  { id: 50, name: "Corsair RM850e ATX 3.0", category: "psu", price: 3290000, originalPrice: 3590000, image: psuCorsairRm850e, specs: ["850W", "80+ Gold", "Full Modular", "ATX 3.0/PCIe 5.0"], inStock: true },
  { id: 51, name: "Corsair RM1000x SHIFT", category: "psu", price: 5790000, originalPrice: 6290000, image: psuCorsairRm1000x, specs: ["1000W", "80+ Gold", "Full Modular", "Side Connector"], inStock: true },
  { id: 52, name: "Seasonic Focus GX-850 ATX 3.0", category: "psu", price: 3590000, originalPrice: 3990000, image: psuSeasonicGx850, specs: ["850W", "80+ Gold", "Full Modular", "12VHPWR"], inStock: true },
  { id: 53, name: "DeepCool PX1000G", category: "psu", price: 3290000, originalPrice: null, image: psuDeepcoolPx1000g, specs: ["1000W", "80+ Gold", "Full Modular", "ATX 3.0"], inStock: true },

  // === Tản nhiệt ===
  { id: 60, name: "Corsair NAUTILUS 240 RS ARGB", category: "cooling", price: 2890000, originalPrice: 3190000, image: coolingCorsairNautilus, specs: ["AIO 240mm", "2x120mm Fan", "ARGB", "LGA 1700/AM5"], inStock: true },
  { id: 61, name: "NZXT Kraken Elite 360 RGB", category: "cooling", price: 9490000, originalPrice: 9990000, image: coolingNzxtKraken, specs: ["AIO 360mm", "2.36\" LCD Screen", "F120 RGB Fan", "LGA 1851/AM5"], inStock: false, note: "Đang nhập hàng" },
  { id: 62, name: "DeepCool AK620 Digital", category: "cooling", price: 2290000, originalPrice: null, image: coolingDeepcoolAk620, specs: ["Tower Cooler", "Dual Tower", "Digital Display", "6 Heatpipes"], inStock: true },
  { id: 63, name: "Corsair iCUE H150i ELITE RGB", category: "cooling", price: 6490000, originalPrice: 6990000, image: coolingCorsairH150i, specs: ["AIO 360mm", "ML120 RGB Fan", "iCUE Control", "LGA 1700/AM5"], inStock: true },

  // === Vỏ Case ===
  { id: 70, name: "NZXT H6 Flow RGB", category: "case", price: 3590000, originalPrice: 3890000, image: caseNzxt, specs: ["Mid Tower", "Tempered Glass", "ATX/M-ATX/ITX", "3x120mm Fan"], inStock: true },
  { id: 71, name: "Lian Li O11 Dynamic EVO", category: "case", price: 5190000, originalPrice: 5490000, image: caseLianliO11, specs: ["Mid Tower", "Dual Chamber", "E-ATX Support", "Tempered Glass"], inStock: true },
  { id: 72, name: "Corsair 4000D Airflow", category: "case", price: 3190000, originalPrice: null, image: caseCorsair4000d, specs: ["Mid Tower", "High Airflow", "ATX/M-ATX/ITX", "2x120mm Fan"], inStock: true },

  // === Phụ kiện ===
  { id: 80, name: "Logitech MX Master 3S", category: "accessories", price: 2890000, originalPrice: null, image: accLogitechMx, specs: ["Wireless", "8K DPI", "USB-C", "Bluetooth/Logi Bolt"], inStock: true },
  { id: 81, name: "Razer DeathAdder V3 Pro", category: "accessories", price: 4490000, originalPrice: 4790000, image: accRazerDeathadder, specs: ["Wireless", "30K DPI", "Focus Pro Sensor", "63g Ultra-light"], inStock: true },
  { id: 82, name: "Keychron Q1 Pro QMK", category: "accessories", price: 5690000, originalPrice: 5990000, image: accKeychronQ1, specs: ["75% Layout", "Hot-swap", "QMK/VIA", "Wireless"], inStock: true },
  { id: 83, name: "Tai Nghe JBL Tune 520BT", category: "accessories", price: 850000, originalPrice: null, image: accJblTune520bt, specs: ["Bluetooth 5.3", "Pin 57 giờ", "Google Assistant", "Mới nguyên Seal"], inStock: true, note: "Nhập khẩu chính hãng - BH 1 tháng - Lỗi hoàn tiền" },
  { 
    id: 84, 
    name: "Tai Nghe Mchose S9 Pro Gaming", 
    category: "accessories", 
    price: 750000, 
    originalPrice: null, 
    image: accMchoseS9pro1,
    images: [accMchoseS9pro1, accMchoseS9pro2, accMchoseS9pro3, accMchoseS9pro4, accMchoseS9pro5],
    specs: ["3 chế độ kết nối", "USB 7.1 Surround", "Driver 50mm", "Mic AI khử ồn"], 
    inStock: true, 
    note: "Chính hãng - Xả lỗ - BH 1 tháng",
    details: "SKU: Mchose S9 Pro\nKết nối: Có dây / 2.4G / Bluetooth / Type-C\nDriver: Loa màng composite PET 50mm\nChụp tai: Bịt tai chống băng + mút hoạt tính + da protein cao cấp\nMicrô: Khử tiếng ồn AI, có thể tháo rời, xoay đa hướng\nThương hiệu: Mchose\nTương thích: PC / PlayStation / Switch / Điện thoại"
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

export default function LinhKien() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetail = (product: typeof products[0]) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      {/* Header */}
      <section className="pt-24 pb-12 bg-muted/50">
        <div className="container">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-primary">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">Linh kiện máy tính</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Linh kiện máy tính
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Linh kiện chính hãng, giá bán lẻ tham khảo từ Hacom, Hoàng Hà PC. Liên hệ để được báo giá tốt nhất khi build PC.
          </p>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm sản phẩm..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                </div>

                {/* Categories */}
                <div className="bg-card rounded-2xl border border-border p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Filter className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Danh mục</h3>
                  </div>
                  <div className="space-y-1">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                          selectedCategory === category.id
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <category.icon className="w-4 h-4" />
                        <span className="text-sm font-medium">{category.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  Hiển thị <span className="font-semibold text-foreground">{filteredProducts.length}</span> sản phẩm
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Products */}
              <div className={viewMode === "grid" 
                ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                : "space-y-4"
              }>
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all group ${
                      viewMode === "list" ? "flex" : ""
                    }`}
                  >
                    {/* Product Image */}
                    <div className={`bg-muted/50 flex items-center justify-center overflow-hidden ${
                      viewMode === "list" ? "w-40 h-40" : "aspect-square"
                    }`}>
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <Monitor className="w-16 h-16 text-muted-foreground/30" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex-1">
                      <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      
                      {/* Specs */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {product.specs.slice(0, 2).map((spec, index) => (
                          <span key={index} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
                            {spec}
                          </span>
                        ))}
                      </div>

                      {/* Price */}
                      <div className="mb-4">
                        <span className="text-xl font-bold text-primary">
                          {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through ml-2">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                      </div>

                      {/* Stock & Actions */}
                      <div className="flex items-center justify-between">
                        {product.inStock ? (
                          <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                            Còn hàng
                          </span>
                        ) : (
                          <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                            {(product as any).note || "Hết hàng"}
                          </span>
                        )}
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetail(product)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" disabled={!product.inStock}>
                            <ShoppingCart className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">Không tìm thấy sản phẩm phù hợp.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </Layout>
  );
}
