import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Search, SlidersHorizontal, Star, Package, ChevronDown,
  Grid3X3, List, ArrowUpDown
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — TradeHub B2B Marketplace" },
      { name: "description", content: "Browse millions of products from verified suppliers worldwide." },
      { property: "og:title", content: "Products — TradeHub" },
      { property: "og:description", content: "Browse millions of products from verified suppliers worldwide." },
    ],
  }),
  component: ProductsPage,
});

const allProducts = [
  { id: "1", name: "Industrial CNC Milling Machine", supplier: "TechPro Manufacturing", price: "$12,500", minOrder: "1 Unit", rating: 4.8, reviews: 156, badge: "Top Rated", category: "Machinery" },
  { id: "2", name: "Organic Cotton Fabric Roll", supplier: "GreenWeave Textiles", price: "$3.50/m", minOrder: "500 Meters", rating: 4.6, reviews: 89, badge: "Verified", category: "Textiles" },
  { id: "3", name: "Stainless Steel Fasteners Kit", supplier: "MetalWorks Co.", price: "$0.12/pc", minOrder: "10,000 Pieces", rating: 4.9, reviews: 312, badge: "Best Seller", category: "Construction" },
  { id: "4", name: "Solar Panel Module 400W", supplier: "SunTech Energy", price: "$185", minOrder: "50 Units", rating: 4.7, reviews: 203, badge: "Eco", category: "Electronics" },
  { id: "5", name: "LED Display Screen P3", supplier: "BrightView Electronics", price: "$890/m²", minOrder: "10 m²", rating: 4.5, reviews: 67, badge: "New", category: "Electronics" },
  { id: "6", name: "Hydraulic Press 100T", supplier: "PowerForge Industries", price: "$28,000", minOrder: "1 Unit", rating: 4.8, reviews: 45, badge: "Premium", category: "Machinery" },
  { id: "7", name: "Polyethylene Granules HDPE", supplier: "ChemSource Global", price: "$1,200/ton", minOrder: "5 Tons", rating: 4.4, reviews: 128, badge: "Verified", category: "Chemicals" },
  { id: "8", name: "Automatic Packaging Machine", supplier: "PackMaster Tech", price: "$8,900", minOrder: "1 Unit", rating: 4.6, reviews: 76, badge: "Featured", category: "Packaging" },
  { id: "9", name: "Organic Fertilizer NPK", supplier: "AgroLife Solutions", price: "$450/ton", minOrder: "10 Tons", rating: 4.3, reviews: 54, badge: "Eco", category: "Agriculture" },
];

const filterCategories = ["All", "Electronics", "Machinery", "Textiles", "Chemicals", "Agriculture", "Construction", "Packaging"];

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = allProducts.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Products</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-60 shrink-0">
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Category</h4>
                    <div className="space-y-1">
                      {filterCategories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setActiveCategory(cat)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-md text-sm transition-colors ${
                            activeCategory === cat
                              ? "bg-accent/10 text-accent font-medium"
                              : "text-muted-foreground hover:bg-secondary"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Price Range</h4>
                    <div className="flex gap-2">
                      <Input placeholder="Min" className="h-8 text-xs" />
                      <Input placeholder="Max" className="h-8 text-xs" />
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Supplier</h4>
                    <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
                      <input type="checkbox" className="rounded border-border" />
                      Verified Only
                    </label>
                    <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer mt-1.5">
                      <input type="checkbox" className="rounded border-border" />
                      Trade Assured
                    </label>
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Rating</h4>
                    {[4, 3, 2].map((r) => (
                      <label key={r} className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer mt-1">
                        <input type="checkbox" className="rounded border-border" />
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: r }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-warning text-warning" />
                          ))}
                          <span className="ml-1">& Up</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {/* Search & Sort Bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search in results..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="default" className="text-sm">
                  <ArrowUpDown className="h-3.5 w-3.5 mr-1" /> Sort
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
                <Button variant="outline" size="icon"><Grid3X3 className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon"><List className="h-4 w-4" /></Button>
              </div>
            </div>

            <div className="text-sm text-muted-foreground mb-4">
              Showing <span className="font-medium text-foreground">{filtered.length}</span> products
              {activeCategory !== "All" && <> in <Badge variant="accent" className="ml-1 text-[10px]">{activeCategory}</Badge></>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <Link key={product.id} to="/products/$productId" params={{ productId: product.id }}>
                  <Card className="card-hover cursor-pointer group overflow-hidden h-full">
                    <div className="h-40 bg-secondary flex items-center justify-center relative">
                      <Package className="h-10 w-10 text-muted-foreground/30" />
                      <Badge variant="accent" className="absolute top-3 left-3 text-[10px]">
                        {product.badge}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-sm group-hover:text-accent transition-colors line-clamp-2">{product.name}</h3>
                      <p className="text-xs text-muted-foreground mt-1">{product.supplier}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <Star className="h-3 w-3 fill-warning text-warning" />
                        <span className="text-xs font-medium">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">({product.reviews})</span>
                      </div>
                      <div className="mt-3 flex items-end justify-between">
                        <div>
                          <div className="text-lg font-bold">{product.price}</div>
                          <div className="text-xs text-muted-foreground">Min: {product.minOrder}</div>
                        </div>
                        <Button variant="outline" size="sm" className="text-xs">Quote</Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-16">
                <Package className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-semibold text-lg">No products found</h3>
                <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters or search query.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
