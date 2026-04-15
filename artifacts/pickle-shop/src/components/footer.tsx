import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t bg-sidebar py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold tracking-tight text-primary">
              OAK & BRINE
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Artisanal, cold-aged vegetable preserves crafted with heritage techniques and uncompromising ingredients.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#products" className="hover:text-primary transition-colors">All Preserves</Link></li>
              <li><Link href="/#products" className="hover:text-primary transition-colors">Spicy Collection</Link></li>
              <li><Link href="/#products" className="hover:text-primary transition-colors">Classic Collection</Link></li>
              <li><Link href="/#products" className="hover:text-primary transition-colors">Gift Sets</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">About</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#story" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="/#process" className="hover:text-primary transition-colors">The Process</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Sourcing</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Journal</Link></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-foreground">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Wholesale</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Oak & Brine Preserves. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
