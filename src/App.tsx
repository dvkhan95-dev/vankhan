/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { 
  ShoppingBag, 
  CheckCircle, 
  Flashlight, 
  TrendingUp, 
  Percent, 
  ExternalLink, 
  LayoutGrid, 
  ChevronRight, 
  ShieldCheck, 
  Zap, 
  Tag, 
  Clock, 
  Facebook, 
  Instagram, 
  Truck, 
  Heart, 
  Sprout, 
  Coffee, 
  Apple, 
  Activity,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS as STATIC_PRODUCTS, CATEGORIES, type Product } from './data';

const PRIMARY_COLOR = "#10B981"; // Emerald green for health
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vT3CL5JIxouyaqvyb-0XQEGuJOmLBf2quShwk6xhAhIqY7BPJosrw-LqM04tROcHQ/pub?gid=1344726084&single=true&output=csv";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(SHEET_CSV_URL, { cache: 'no-cache' });
        if (!response.ok) throw new Error('Failed to fetch sheet data');
        const csvText = await response.text();
        
        // Simple CSV parser
        const lines = csvText.split('\n').filter(line => line.trim());
        
        const parsedProducts: Product[] = lines.slice(1).map((line, index) => {
          // Robust CSV split that handles potential commas inside quotes
          const values: string[] = [];
          let current = "";
          let inQuotes = false;
          for (let i = 0; i < line.length; i++) {
            const char = line[i];
            if (char === '"') {
              inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
              values.push(current.trim().replace(/^"|"$/g, ''));
              current = "";
            } else {
              current += char;
            }
          }
          values.push(current.trim().replace(/^"|"$/g, ''));
          
          const parsePrice = (priceStr: string) => {
            if (!priceStr) return 0;
            return parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
          };

          const categoryName = values[0];
          const categoryMap: Record<string, string> = {
            "Thực phẩm tự nhiên": "natural-food",
            "Bột thảo dược": "herbal-powders",
            "Các loại trà": "tea",
            "Thực phẩm bổ sung": "supplements",
          };

          // Postimg helper: try to handle simple mistakes if possible
          let imageUrl = values[3] || "";
          if (imageUrl.includes('postimg.cc') && !imageUrl.includes('i.postimg.cc')) {
             console.warn(`Sản phẩm "${values[1]}" đang dùng link PostImg không trực tiếp. Hãy dùng "Direct Link".`);
          }

          return {
            id: `sheet-${index}`,
            category: categoryMap[categoryName] || "all",
            name: values[1] || "Sản phẩm",
            affiliateUrl: values[2] || "#",
            imageUrl: imageUrl,
            originalPrice: parsePrice(values[4]),
            price: parsePrice(values[5]),
            badges: index % 3 === 0 ? ["Deal hot"] : index % 3 === 1 ? ["Bán chạy"] : ["Giảm sâu"]
          };
        });

        if (parsedProducts.length > 0) {
          setProducts(parsedProducts);
        }
      } catch (error) {
        console.error("Error fetching sheet data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter(p => p.category === activeCategory);
  }, [activeCategory, products]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sprout': return <Sprout className="w-5 h-5" />;
      case 'Coffee': return <Coffee className="w-5 h-5" />;
      case 'Apple': return <Apple className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      default: return <LayoutGrid className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 scroll-smooth">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-[#10B981] p-1.5 rounded-lg">
              <Heart className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-lg tracking-tight text-[#10B981]">SỨC KHOẺ MỖI NGÀY</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#catalog" className="text-sm font-medium hover:text-[#10B981] transition-colors">Sản phẩm</a>
            <a href="#features" className="text-sm font-medium hover:text-[#10B981] transition-colors">Lý do chọn</a>
            <div className="flex items-center gap-1.5 bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">
              <CheckCircle className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Chính Hãng 100%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-24 md:pb-32 bg-emerald-50/30">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <Activity className="w-full h-full text-emerald-200" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full mb-6 border border-emerald-200">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-sm font-bold uppercase tracking-widest">Chăm Sóc Toàn Diện</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-[1.1] tracking-tighter">
              Sức Khoẻ Mỗi Ngày
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Khám phá tinh hoa thảo mộc tự nhiên: từ bột nghệ, bột quế nguyên chất đến các loại trà thảo mộc thanh lọc cơ thể. Giải pháp chăm sóc sức khoẻ từ thiên nhiên mỗi ngày.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-[#10B981] hover:bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-base shadow-xl shadow-emerald-100 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                Danh sách sản phẩm
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">Sản phẩm nổi bật</h2>
              <p className="text-gray-500 font-medium">Lựa chọn tinh tuý cho sức khoẻ của gia đình bạn</p>
            </div>
            {isLoading && (
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 animate-pulse">
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang cập nhật...
              </div>
            )}
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-4 -mx-4 px-4 md:px-0 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id 
                    ? 'bg-[#10B981] text-white shadow-xl shadow-emerald-100' 
                    : 'bg-white text-gray-600 border border-gray-100 hover:border-emerald-200'
                }`}
              >
                {getIcon(cat.icon)}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-3xl hover:shadow-emerald-100 transition-all hover:-translate-y-2 block p-3"
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-gray-50">
                  <img 
                    src={product.imageUrl} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60";
                    }}
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.badges.map((badge, idx) => (
                      <span 
                        key={idx}
                        className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md ${
                          badge === 'Deal hot' ? 'bg-red-500 text-white' :
                          badge === 'Bán chạy' ? 'bg-[#10B981] text-white' :
                          'bg-yellow-400 text-gray-900'
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-[0.2em]">
                      {CATEGORIES.find(c => c.id === product.category)?.name || "Thảo mộc"}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2 min-h-[3.5rem] group-hover:text-emerald-600 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-end justify-between mb-6">
                    <div>
                      <p className="text-xs text-gray-400 line-through mb-1 font-medium">
                        {formatPrice(product.originalPrice)}
                      </p>
                      <p className="text-xl font-black text-gray-900">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                    {product.originalPrice > product.price && (
                      <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg text-xs font-black">
                        -{Math.round((1 - product.price/product.originalPrice) * 100)}%
                      </div>
                    )}
                  </div>

                  <a
                    href={product.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#10B981] hover:bg-emerald-600 text-white py-4 rounded-xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-50"
                  >
                    MUA NGAY
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-[#10B981] py-24 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20 text-white">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Vì sao nên chọn chúng tôi?</h2>
            <p className="opacity-80 max-w-2xl mx-auto text-base">Chúng tôi sàng lọc kĩ lưỡng từng sản phẩm để đảm bảo sức khoẻ và an toàn tuyệt đối cho người tiêu dùng.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: <ShieldCheck className="w-10 h-10" />, title: "Sản phẩm chính hãng", desc: "Nguồn gốc rõ ràng, đầy đủ giấy tờ kiểm định và tem mác từ nhà sản xuất." },
              { icon: <Activity className="w-10 h-10" />, title: "Chuyên gia chọn lọc", desc: "Mọi sản phẩm đều được đội ngũ chuyên môn đánh giá kĩ lưỡng trước khi đăng tải." },
              { icon: <Truck className="w-10 h-10" />, title: "Giao hàng tận nơi", desc: "Liên kết trực tiếp với Shopee đảm bảo quy trình giao nhận an toàn, nhanh chóng." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-[2.5rem] hover:bg-white/15 transition-all">
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="opacity-70 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-8">
              <div className="bg-[#10B981] p-2 rounded-xl">
                <Heart className="text-white w-8 h-8" />
              </div>
              <span className="font-black text-2xl tracking-tighter text-[#10B981]">SỨC KHOẺ MỖI NGÀY</span>
            </div>
            <p className="text-gray-500 font-medium text-base leading-relaxed mb-10">
              Sứ mệnh của chúng tôi là mang lại những giải pháp chăm sóc sức khoẻ tốt nhất cho cộng đồng thông qua việc kết nối người dùng với các nhãn hàng uy tín.
            </p>
            <div className="flex justify-center gap-6">
              <a 
                href="https://www.facebook.com/people/S%E1%BB%A9c-Kho%E1%BA%BB-M%E1%BB%97i-Ng%C3%A0y/61553038735611/?sk=reels_tab" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-gray-50 hover:bg-emerald-50 hover:text-emerald-600 transition-all text-gray-400"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="p-4 rounded-2xl bg-gray-50 hover:bg-emerald-50 hover:text-emerald-600 transition-all text-gray-400">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div className="pt-12 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400 mb-8 italic max-w-2xl mx-auto">
              Disclaimer: Website chia sẻ các sản phẩm chất lượng với giá ưu đãi thông qua mô hình tiếp thị liên kết (Affiliate Marketing). 
              Chúng tôi không trực tiếp bán hàng hay thu thập dữ liệu cá nhân của người dùng.
            </p>
            <p className="text-sm text-gray-600 font-bold tracking-widest uppercase">
              &copy; {new Date().getFullYear()} SỨC KHOẺ MỖI NGÀY.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
