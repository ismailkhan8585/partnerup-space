import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search, ArrowRight, Shield, Globe, Truck, TrendingUp,
  Star, Package, Factory, Cpu, Shirt, Beaker, Wheat,
  HardHat, Car, Box, Users, CheckCircle, Zap
} from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TradeHub — Global B2B Marketplace" },
      { name: "description", content: "Connect with verified suppliers worldwide. Bulk purchasing, RFQs, and secure transactions for businesses." },
      { property: "og:title", content: "TradeHub — Global B2B Marketplace" },
      { property: "og:description", content: "Connect with verified suppliers worldwide." },
    ],
  }),
  component: HomePage,
});

const categories = [
  { name: "Electronics", icon: Cpu, count: "24,500+" },
  { name: "Machinery", icon: Factory, count: "18,200+" },
  { name: "Textiles", icon: Shirt, count: "31,800+" },
  { name: "Chemicals", icon: Beaker, count: "12,400+" },
  { name: "Agriculture", icon: Wheat, count: "15,600+" },
  { name: "Construction", icon: HardHat, count: "9,800+" },
  { name: "Automotive", icon: Car, count: "7,200+" },
  { name: "Packaging", icon: Box, count: "11,300+" },
];

const featuredProducts = [
  { id: "1", name: "Industrial CNC Milling Machine", supplier: "TechPro Manufacturing", price: "$12,500", minOrder: "1 Unit", rating: 4.8, reviews: 156, badge: "Top Rated" },
  { id: "2", name: "Organic Cotton Fabric Roll", supplier: "GreenWeave Textiles", price: "$3.50/m", minOrder: "500 Meters", rating: 4.6, reviews: 89, badge: "Verified" },
  { id: "3", name: "Stainless Steel Fasteners Kit", supplier: "MetalWorks Co.", price: "$0.12/pc", minOrder: "10,000 Pieces", rating: 4.9, reviews: 312, badge: "Best Seller" },
  { id: "4", name: "Solar Panel Module 400W", supplier: "SunTech Energy", price: "$185", minOrder: "50 Units", rating: 4.7, reviews: 203, badge: "Eco" },
  { id: "5", name: "LED Display Screen P3", supplier: "BrightView Electronics", price: "$890/m²", minOrder: "10 m²", rating: 4.5, reviews: 67, badge: "New" },
  { id: "6", name: "Hydraulic Press 100T", supplier: "PowerForge Industries", price: "$28,000", minOrder: "1 Unit", rating: 4.8, reviews: 45, badge: "Premium" },
];

const stats = [
  { value: "50K+", label: "Active Businesses", icon: Users },
  { value: "2M+", label: "Products Listed", icon: Package },
  { value: "120+", label: "Countries Served", icon: Globe },
  { value: "99.5%", label: "Transaction Success", icon: CheckCircle },
];

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={800} />
          <div className="absolute inset-0 hero-gradient opacity-85" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="max-w-2xl animate-fade-up">
            <Badge variant="accent" className="mb-4">
              <Zap className="h-3 w-3 mr-1" /> AI-Powered Supplier Matching
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
              Source Smarter.<br />
              <span className="text-gradient">Trade Global.</span>
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-lg leading-relaxed">
              Connect with verified suppliers worldwide. Streamline bulk purchasing with secure payments, real-time tracking, and AI-powered recommendations.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products">
                <Button variant="hero" size="xl">
                  Start Sourcing <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Button variant="heroOutline" size="xl">
                Become a Seller
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <stat.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Browse Categories</h2>
              <p className="text-muted-foreground mt-1">Explore millions of products across industries</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((cat) => (
              <Link key={cat.name} to="/products">
                <Card className="card-hover cursor-pointer group">
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className="h-11 w-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                      <cat.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm truncate">{cat.name}</div>
                      <div className="text-xs text-muted-foreground">{cat.count} products</div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Featured Products</h2>
              <p className="text-muted-foreground mt-1">Handpicked by our AI for your industry</p>
            </div>
            <Link to="/products" className="hidden sm:flex items-center gap-1 text-sm font-medium text-accent hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProducts.map((product) => (
              <Link key={product.id} to="/products/$productId" params={{ productId: product.id }}>
                <Card className="card-hover cursor-pointer group overflow-hidden">
                  <div className="h-44 bg-secondary flex items-center justify-center relative">
                    <Package className="h-12 w-12 text-muted-foreground/30" />
                    <Badge variant="accent" className="absolute top-3 left-3 text-[10px]">
                      {product.badge}
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-sm group-hover:text-accent transition-colors line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{product.supplier}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-3 w-3 fill-warning text-warning" />
                      <span className="text-xs font-medium">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <div className="text-lg font-bold text-foreground">{product.price}</div>
                        <div className="text-xs text-muted-foreground">Min. Order: {product.minOrder}</div>
                      </div>
                      <Button variant="outline" size="sm" className="text-xs">
                        Get Quote
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Why Businesses Choose TradeHub</h2>
            <p className="text-muted-foreground mt-2 max-w-lg mx-auto">Trusted by 50,000+ companies across 120 countries</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: "Secure Transactions", desc: "Escrow payments, verified suppliers, and buyer protection on every order." },
              { icon: TrendingUp, title: "AI-Powered Matching", desc: "Smart recommendations based on your purchase history and industry needs." },
              { icon: Truck, title: "Global Logistics", desc: "Integrated shipping, real-time tracking, and multi-currency support." },
            ].map((feat) => (
              <Card key={feat.title} className="border-0 shadow-none bg-transparent">
                <CardContent className="p-6 text-center">
                  <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <feat.icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hero-gradient py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground">Ready to Transform Your Supply Chain?</h2>
          <p className="text-primary-foreground/70 mt-2 max-w-md mx-auto">Join thousands of businesses already trading on TradeHub.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Button variant="hero" size="xl">Get Started Free</Button>
            <Button variant="heroOutline" size="lg">Contact Sales</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
