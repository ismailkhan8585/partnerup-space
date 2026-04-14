import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Star, Package, Shield, Truck, MessageSquare,
  MapPin, Clock, CheckCircle, ChevronRight, Heart, Share2, Minus, Plus
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/products/$productId")({
  head: () => ({
    meta: [
      { title: "Product Details — TradeHub" },
      { name: "description", content: "View product specifications, supplier details, and request a quote." },
      { property: "og:title", content: "Product Details — TradeHub" },
      { property: "og:description", content: "View product specifications and request a quote." },
    ],
  }),
  component: ProductDetailPage,
});

const productData: Record<string, {
  name: string; supplier: string; price: string; minOrder: string;
  rating: number; reviews: number; badge: string; description: string;
  specs: { label: string; value: string }[];
  location: string; responseTime: string; yearsActive: number;
}> = {
  "1": {
    name: "Industrial CNC Milling Machine", supplier: "TechPro Manufacturing",
    price: "$12,500", minOrder: "1 Unit", rating: 4.8, reviews: 156, badge: "Top Rated",
    description: "High-precision 5-axis CNC milling machine with automatic tool changer. Designed for heavy-duty industrial machining with tight tolerances. Features include Siemens CNC controller, 24-tool magazine, and coolant system.",
    specs: [
      { label: "Axis", value: "5-Axis" }, { label: "Spindle Speed", value: "12,000 RPM" },
      { label: "Table Size", value: "1200 x 600mm" }, { label: "Power", value: "15kW" },
      { label: "Weight", value: "4,500 kg" }, { label: "Warranty", value: "2 Years" },
    ],
    location: "Shenzhen, China", responseTime: "< 24 hours", yearsActive: 12,
  },
  "2": {
    name: "Organic Cotton Fabric Roll", supplier: "GreenWeave Textiles",
    price: "$3.50/m", minOrder: "500 Meters", rating: 4.6, reviews: 89, badge: "Verified",
    description: "GOTS certified organic cotton fabric, 160gsm, suitable for garments and home textiles. Available in 45+ colors with custom dyeing options. Pre-shrunk and enzyme-washed.",
    specs: [
      { label: "Weight", value: "160 GSM" }, { label: "Width", value: "150cm" },
      { label: "Composition", value: "100% Organic Cotton" }, { label: "Certification", value: "GOTS" },
      { label: "Shrinkage", value: "< 3%" }, { label: "Colors", value: "45+" },
    ],
    location: "Mumbai, India", responseTime: "< 12 hours", yearsActive: 8,
  },
};

const defaultProduct = {
  name: "Premium Industrial Product", supplier: "Global Supplier Co.",
  price: "$5,000", minOrder: "10 Units", rating: 4.7, reviews: 120, badge: "Featured",
  description: "High-quality industrial product designed for B2B applications. Contact supplier for detailed specifications and custom configurations.",
  specs: [
    { label: "Type", value: "Industrial Grade" }, { label: "Origin", value: "International" },
    { label: "Certification", value: "ISO 9001" }, { label: "Warranty", value: "1 Year" },
  ],
  location: "International", responseTime: "< 24 hours", yearsActive: 5,
};

function ProductDetailPage() {
  const { productId } = Route.useParams();
  const product = productData[productId] || defaultProduct;
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/products" className="hover:text-foreground transition-colors">Products</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium line-clamp-1">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <Card className="overflow-hidden">
              <div className="h-80 md:h-96 bg-secondary flex items-center justify-center relative">
                <Package className="h-20 w-20 text-muted-foreground/20" />
                <Badge variant="accent" className="absolute top-4 left-4">{product.badge}</Badge>
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button variant="outline" size="icon" className="h-8 w-8 bg-card/80 backdrop-blur-sm">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="h-8 w-8 bg-card/80 backdrop-blur-sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
            {/* Thumbnails */}
            <div className="flex gap-2 mt-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-16 w-16 rounded-lg border bg-secondary flex items-center justify-center cursor-pointer hover:border-accent transition-colors">
                  <Package className="h-6 w-6 text-muted-foreground/20" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="success">{product.badge}</Badge>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="text-sm font-semibold">{product.rating}</span>
                <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
            <p className="text-sm text-muted-foreground mt-1">by <span className="text-accent font-medium">{product.supplier}</span></p>

            <div className="mt-6 p-4 rounded-xl bg-surface border">
              <div className="text-3xl font-bold text-foreground">{product.price}</div>
              <div className="text-sm text-muted-foreground mt-1">Min. Order: {product.minOrder}</div>

              <div className="flex items-center gap-3 mt-4">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQuantity(quantity + 1)}>
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-3 mt-5">
                <Button variant="hero" size="lg" className="flex-1">
                  <MessageSquare className="h-4 w-4" /> Request Quote
                </Button>
                <Button variant="outline" size="lg" className="flex-1">
                  Contact Supplier
                </Button>
              </div>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-3 gap-3 mt-5">
              {[
                { icon: Shield, label: "Buyer Protection" },
                { icon: Truck, label: "Fast Shipping" },
                { icon: CheckCircle, label: "Quality Assured" },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center gap-1 p-3 rounded-lg bg-surface text-center">
                  <t.icon className="h-5 w-5 text-accent" />
                  <span className="text-[11px] text-muted-foreground">{t.label}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mt-6">{product.description}</p>
          </div>
        </div>

        {/* Specs & Supplier Info */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between py-2.5 text-sm">
                    <span className="text-muted-foreground">{spec.label}</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Supplier Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="font-bold text-accent">{product.supplier.charAt(0)}</span>
                </div>
                <div>
                  <div className="font-semibold">{product.supplier}</div>
                  <Badge variant="success" className="text-[10px] mt-0.5">Verified Supplier</Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {product.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" /> Response Time: {product.responseTime}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-4 w-4" /> {product.yearsActive} Years on TradeHub
                </div>
              </div>
              <Button variant="outline" className="w-full">View Supplier Profile</Button>
            </CardContent>
          </Card>
        </div>

        {/* RFQ Form */}
        <Card className="mt-10">
          <CardHeader>
            <CardTitle className="text-lg">Request for Quote (RFQ)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Quantity Needed</label>
                <Input placeholder="e.g., 500 units" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Target Price</label>
                <Input placeholder="e.g., $10/unit" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium mb-1.5 block">Requirements</label>
                <Textarea placeholder="Describe your specific requirements, customization needs, delivery timeline..." rows={3} />
              </div>
            </div>
            <Button variant="hero" size="lg" className="mt-4">
              Submit RFQ <ChevronRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
