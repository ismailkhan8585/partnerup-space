import { Link } from "@tanstack/react-router";
import { Globe, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-7 w-7 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-xs">B2</span>
              </div>
              <span className="font-heading text-lg font-bold">TradeHub</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The global B2B marketplace connecting businesses for bulk purchases and product sourcing.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">For Buyers</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/products" className="hover:text-foreground transition-colors">Browse Products</Link></li>
              <li><Link to="/products" className="hover:text-foreground transition-colors">Request for Quote</Link></li>
              <li><Link to="/products" className="hover:text-foreground transition-colors">Order Tracking</Link></li>
              <li><Link to="/products" className="hover:text-foreground transition-colors">Buyer Protection</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">For Sellers</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/products" className="hover:text-foreground transition-colors">Sell on TradeHub</Link></li>
              <li><Link to="/products" className="hover:text-foreground transition-colors">Seller Dashboard</Link></li>
              <li><Link to="/products" className="hover:text-foreground transition-colors">Analytics</Link></li>
              <li><Link to="/products" className="hover:text-foreground transition-colors">Pricing Plans</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> support@tradehub.com</li>
              <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> +1 (800) 555-0199</li>
              <li className="flex items-center gap-2"><Globe className="h-3.5 w-3.5" /> 45+ Countries</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground">
          <span>© 2026 TradeHub. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/products" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/products" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link to="/products" className="hover:text-foreground transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
