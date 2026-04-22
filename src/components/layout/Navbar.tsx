import { ReactNode } from "react";
import { Link } from "wouter";
import { ShoppingBag, Coffee, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-serif text-2xl font-bold tracking-tight">
            <Coffee className="h-6 w-6 text-primary" />
            <span>Crequi</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/shop" className="hover:text-foreground transition-colors">Notre Café</Link>
            <Link href="/orders" className="hover:text-foreground transition-colors">Commandes</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/admin" className="hidden md:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Admin
          </Link>
          <Link href="/cart" className="relative group p-2">
            <ShoppingBag className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
