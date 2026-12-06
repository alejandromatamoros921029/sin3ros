import { Link } from "@tanstack/react-router";
import { Heart, MapPin, ShoppingBag, User } from "lucide-react";
import { Logo } from "./Logo";

export function TopNav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <Logo className="h-7 w-auto" />
          </Link>
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Mercado</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Mayoristas</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Ofertas</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Categorías</Link>
          </div>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">
            <MapPin className="size-3.5" />
            <span>La Habana</span>
          </button>
          <button className="size-9 grid place-items-center text-muted-foreground hover:text-foreground transition-colors">
            <Heart className="size-4" />
          </button>
          <button className="size-9 grid place-items-center text-muted-foreground hover:text-foreground transition-colors">
            <User className="size-4" />
          </button>
          <button className="ml-1 inline-flex items-center gap-2 rounded-full bg-foreground text-background px-4 py-2 text-xs font-semibold hover:bg-foreground/90 transition">
            <ShoppingBag className="size-3.5" />
            <span className="hidden sm:inline">Mi pedido</span>
            <span className="font-mono text-[10px] opacity-70">3</span>
          </button>
        </div>
      </div>
    </nav>
  );
}