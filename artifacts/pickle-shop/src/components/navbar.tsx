import { useState } from "react";
import { Link } from "wouter";
import { ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { CartDrawer } from "@/components/cart-drawer";

export function Navbar() {
  const { itemCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              <span className="sr-only">Toggle menu</span>
            </Button>
            
            <Link href="/" className="flex items-center gap-2" data-testid="link-home">
              <span className="font-serif text-xl font-bold tracking-tight text-primary">
                OAK & BRINE
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/#products" className="transition-colors hover:text-primary">
              Shop Collection
            </Link>
            <Link href="/#process" className="transition-colors hover:text-primary">
              Our Process
            </Link>
            <Link href="/#story" className="transition-colors hover:text-primary">
              The Story
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
              data-testid="button-open-cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Open cart</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-background/95 backdrop-blur-sm md:hidden">
          <nav className="flex flex-col items-center justify-center h-full gap-8 text-xl font-serif">
            <Link 
              href="/#products" 
              className="transition-colors hover:text-primary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Shop Collection
            </Link>
            <Link 
              href="/#process" 
              className="transition-colors hover:text-primary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Process
            </Link>
            <Link 
              href="/#story" 
              className="transition-colors hover:text-primary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              The Story
            </Link>
          </nav>
        </div>
      )}
      
      <CartDrawer />
    </>
  );
}
