import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Phone, MessageCircle, ShoppingCart, AlertTriangle, Check, X, Package, Shield, Truck, Info, ChevronLeft, ChevronRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number | null;
  image: string | null;
  images?: string[];
  specs: string[];
  inStock: boolean;
  note?: string;
  details?: string;
}

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("vi-VN").format(price) + "đ";
}

const categoryNames: Record<string, string> = {
  cpu: "CPU - Bộ vi xử lý",
  ram: "RAM - Bộ nhớ trong",
  ssd: "SSD/HDD - Ổ cứng",
  vga: "VGA - Card đồ họa",
  mainboard: "Mainboard - Bo mạch chủ",
  psu: "PSU - Nguồn máy tính",
  cooling: "Tản nhiệt",
  case: "Case - Vỏ máy tính",
  accessories: "Phụ kiện",
};

export function ProductDetailModal({ product, open, onOpenChange }: ProductDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) return null;

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100) 
    : 0;

  // Get all images (support both single image and multiple images)
  const allImages = product.images && product.images.length > 0 
    ? product.images 
    : product.image 
      ? [product.image] 
      : [];

  const hasMultipleImages = allImages.length > 1;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  // Reset image index when product changes
  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setCurrentImageIndex(0);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold pr-8">{product.name}</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {/* Product Image with Slideshow */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-muted/50 rounded-xl flex items-center justify-center overflow-hidden border border-border">
              {allImages.length > 0 ? (
                <>
                  <img 
                    src={allImages[currentImageIndex]} 
                    alt={`${product.name} - Ảnh ${currentImageIndex + 1}`} 
                    className="w-full h-full object-contain p-4"
                  />
                  {hasMultipleImages && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 border border-border flex items-center justify-center hover:bg-background transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-background/80 px-3 py-1 rounded-full text-xs font-medium">
                        {currentImageIndex + 1} / {allImages.length}
                      </div>
                    </>
                  )}
                </>
              ) : (
                <div className="text-center p-8">
                  <Package className="w-24 h-24 text-muted-foreground/30 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Hình ảnh sản phẩm</p>
                </div>
              )}
            </div>

            {/* Thumbnail navigation for multiple images */}
            {hasMultipleImages && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`shrink-0 w-16 h-16 rounded-lg border-2 overflow-hidden transition-all ${
                      currentImageIndex === index 
                        ? "border-primary ring-2 ring-primary/20" 
                        : "border-border hover:border-muted-foreground"
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Status Badges */}
            <div className="flex flex-wrap gap-2">
              {product.inStock ? (
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  <Check className="w-3 h-3 mr-1" />
                  Còn hàng
                </Badge>
              ) : (
                <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                  <X className="w-3 h-3 mr-1" />
                  {product.note || "Hết hàng"}
                </Badge>
              )}
              {product.note && product.inStock && (
                <Badge variant="outline" className="border-primary/50 text-primary">
                  <Info className="w-3 h-3 mr-1" />
                  {product.note}
                </Badge>
              )}
              {discount > 0 && (
                <Badge className="bg-red-500 text-white hover:bg-red-500">
                  -{discount}%
                </Badge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-5">
            {/* Category */}
            <div>
              <span className="text-sm text-muted-foreground">Danh mục</span>
              <p className="font-medium text-foreground">{categoryNames[product.category] || product.category}</p>
            </div>

            {/* Price */}
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-4">
              <span className="text-sm text-muted-foreground">Giá bán</span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Specs */}
            <div>
              <span className="text-sm text-muted-foreground mb-2 block">Thông số kỹ thuật</span>
              <div className="grid grid-cols-2 gap-2">
                {product.specs.map((spec, index) => (
                  <div key={index} className="flex items-center gap-2 bg-muted/50 px-3 py-2 rounded-lg">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Product Details */}
            {product.details && (
              <div>
                <span className="text-sm text-muted-foreground mb-2 block">Thông tin chi tiết</span>
                <div className="bg-muted/30 rounded-xl p-4 text-sm text-foreground whitespace-pre-line">
                  {product.details}
                </div>
              </div>
            )}

            {/* Benefits */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-green-600" />
                <span>Bảo hành chính hãng</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="w-4 h-4 text-blue-600" />
                <span>Giao hàng toàn quốc</span>
              </div>
            </div>

            <Separator />

            {/* Contact Actions */}
            <div className="space-y-3">
              <Button className="w-full" size="lg" disabled={!product.inStock}>
                <ShoppingCart className="w-5 h-5 mr-2" />
                {product.inStock ? "Đặt hàng ngay" : "Hết hàng"}
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" size="lg" asChild>
                  <a href="tel:0906295793">
                    <Phone className="w-4 h-4 mr-2" />
                    Gọi ngay
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://zalo.me/0906295793" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat Zalo
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Price Notice */}
        <div className="mt-6 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-800 dark:text-amber-200 mb-1">Lưu ý quan trọng</p>
              <p className="text-sm text-amber-700 dark:text-amber-300">
                Do giá linh kiện thay đổi theo thị trường, quý khách vui lòng liên hệ trước khi đặt hàng để xác nhận giá và tình trạng sản phẩm.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
