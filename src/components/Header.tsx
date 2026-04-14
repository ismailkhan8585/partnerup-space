import { Link, useLocation } from "@tanstack/react-router";
import { Search, ShoppingCart, Globe, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const categories = [
  "Electronics", "Machinery", "Textiles", "Chemicals",
  "Agriculture", "Construction", "Automotive", "Packaging"
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-sm">
      {/* Top bar */}
      <div className="border-b border-border/50 bg-surface">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <span>B2B Global Marketplace</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Trusted by 50,000+ businesses</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-1 hover:text-foreground transition-colors">
              <Globe className="h-3 w-3" />
              English
            </button>
            <Link to="/products" className="hover:text-foreground transition-colors">Help</Link>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-accent-foreground font-bold text-sm">B2</span>
          </div>
          <span className="font-heading text-xl font-bold text-foreground hidden sm:block">TradeHub</span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-2xl hidden md:flex">
          <div className="flex w-full rounded-lg border border-border overflow-hidden focus-within:ring-2 focus-within:ring-ring">
            <div className="relative group">
              <button className="h-10 px-3 text-sm text-muted-foreground bg-secondary hover:bg-secondary/80 flex items-center gap-1 border-r transition-colors">
                All Categories
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>
            <Input
              placeholder="Search products, suppliers, brands..."
              className="border-0 shadow-none focus-visible:ring-0 rounded-none h-10"
            />
            <Button variant="hero" size="default" className="rounded-none h-10 px-5">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 ml-auto">
          <Link to="/products">
            <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
              Products
            </Button>
          </Link>
          <Link to="/products/$productId" params={{ productId: "1" }}>
            <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
              RFQ
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">3</span>
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:inline-flex">
            Sign In
          </Button>
          <Button variant="hero" size="sm" className="hidden sm:inline-flex">
            Join Free
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Category bar */}
      <div className="border-t border-border/50 hidden lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-4 py-1.5">
          {categories.map((cat) => (
            <Link
              key={cat}
              to="/products"
              className="px-3 py-1 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded-md transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-card p-4 animate-fade-in">
          <div className="flex rounded-lg border overflow-hidden mb-4">
            <Input placeholder="Search products..." className="border-0 shadow-none focus-visible:ring-0" />
            <Button variant="hero" size="default" className="rounded-none">
              <Search className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-1">
            <Link to="/products" className="px-3 py-2 text-sm hover:bg-secondary rounded-md" onClick={() => setMobileOpen(false)}>Products</Link>
            <Link to="/products/$productId" params={{ productId: "1" }} className="px-3 py-2 text-sm hover:bg-secondary rounded-md" onClick={() => setMobileOpen(false)}>RFQ</Link>
            {categories.map((cat) => (
              <Link key={cat} to="/products" className="px-3 py-2 text-sm text-muted-foreground hover:bg-secondary rounded-md" onClick={() => setMobileOpen(false)}>{cat}</Link>
            ))}
          </div>
          <div className="flex gap-2 mt-4 pt-4 border-t">
            <Button variant="outline" size="sm" className="flex-1">Sign In</Button>
            <Button variant="hero" size="sm" className="flex-1">Join Free</Button>
          </div>
        </div>
      )}
    </header>
  );
}
