export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  affiliateUrl: string;
  category: string;
  badges: ("Deal hot" | "Bán chạy" | "Giảm sâu")[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  { id: "all", name: "Tất cả", icon: "LayoutGrid" },
  { id: "herbal-powders", name: "Bột thảo dược", icon: "Sprout" },
  { id: "tea", name: "Các loại trà", icon: "Coffee" },
  { id: "supplements", name: "Thực phẩm bổ sung", icon: "Bones" },
  { id: "natural-food", name: "Thực phẩm tự nhiên", icon: "Apple" },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Bột Nghệ Nguyên Chất Tách Tinh Dầu - 500g",
    price: 185000,
    originalPrice: 250000,
    imageUrl: "https://images.unsplash.com/photo-1615485240384-55444fa9068c?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "herbal-powders",
    badges: ["Deal hot", "Bán chạy"],
  },
  {
    id: "2",
    name: "Bột Quế Thanh Sạch - Gia Vị Và Sức Khoẻ",
    price: 85000,
    originalPrice: 120000,
    imageUrl: "https://images.unsplash.com/photo-1599940778173-e276d4acb2bb?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "herbal-powders",
    badges: ["Giảm sâu"],
  },
  {
    id: "3",
    name: "Trà Xanh Thái Nguyên Thượng Hạng - 200g",
    price: 150000,
    originalPrice: 220000,
    imageUrl: "https://images.unsplash.com/photo-1594631252845-29fc458621b8?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "tea",
    badges: ["Bán chạy"],
  },
  {
    id: "4",
    name: "Trà Hoa Cúc Sấy Lạnh Giúp Ngon Giấc",
    price: 120000,
    originalPrice: 180000,
    imageUrl: "https://images.unsplash.com/photo-1591147514330-84a261899147?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "tea",
    badges: ["Deal hot"],
  },
  {
    id: "5",
    name: "Bột Gừng Sẻ Nguyên Chất Cao Cấp",
    price: 95000,
    originalPrice: 135000,
    imageUrl: "https://images.unsplash.com/photo-1621345945321-df621a687f82?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "herbal-powders",
    badges: ["Bán chạy", "Giảm sâu"],
  },
  {
    id: "6",
    name: "Mật Ong Ruồi Rừng Nguyên Chất - 500ml",
    price: 450000,
    originalPrice: 650000,
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "natural-food",
    badges: ["Deal hot"],
  },
  {
    id: "7",
    name: "Táo Đỏ Tân Cương Loại 1 Thượng Hạng",
    price: 165000,
    originalPrice: 250000,
    imageUrl: "https://images.unsplash.com/photo-1616671285410-09094e9f7331?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "natural-food",
    badges: ["Bán chạy"],
  },
  {
    id: "8",
    name: "Trà Tâm Sen Giúp An Thần Dễ Ngủ",
    price: 85000,
    originalPrice: 110000,
    imageUrl: "https://images.unsplash.com/photo-1544787210-2211d44b565a?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "tea",
    badges: ["Deal hot"],
  },
  {
    id: "9",
    name: "Tinh Bột Nghệ Nano Curcumin Cao Cấp",
    price: 320000,
    originalPrice: 450000,
    imageUrl: "https://images.unsplash.com/photo-1615485240384-55444fa9068c?w=500&auto=format&fit=crop&q=60",
    affiliateUrl: "https://shopee.vn",
    category: "herbal-powders",
    badges: ["Giảm sâu"],
  },
];
