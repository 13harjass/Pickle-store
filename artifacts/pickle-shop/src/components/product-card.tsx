import { useState, useEffect } from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product, MIN_GRAMS, MAX_GRAMS, GRAM_STEP, calculatePrice, formatCurrency } from "@/lib/data";
import { useCart } from "@/hooks/use-cart";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [grams, setGrams] = useState<number>(MIN_GRAMS * 10); // Default to 100g
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  const handleDecrease = () => {
    if (grams > MIN_GRAMS) {
      setGrams(grams - GRAM_STEP);
    }
  };

  const handleIncrease = () => {
    if (grams < MAX_GRAMS) {
      setGrams(grams + GRAM_STEP);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, grams);
    setIsAdded(true);
    
    // Reset added state after animation
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  // Add slight delay to animation based on index
  const animationDelay = `${index * 100}ms`;

  return (
    <div 
      className="group flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both"
      style={{ animationDelay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "h-full w-full object-cover object-center transition-transform duration-700 ease-out",
            isHovered ? "scale-105" : "scale-100"
          )}
        />
        
        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span className="inline-flex items-center rounded-full bg-background/80 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-foreground">
            {product.category}
          </span>
        </div>

        {/* Quick Add overlay on hover (desktop) */}
        <div 
          className={cn(
            "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 pt-12 transition-opacity duration-300 hidden md:flex flex-col gap-3",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="flex items-center justify-between bg-background/95 backdrop-blur-sm rounded-full p-1 shadow-lg">
            <button
              onClick={handleDecrease}
              disabled={grams <= MIN_GRAMS}
              className="p-2 rounded-full hover:bg-muted disabled:opacity-50 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" />
            </button>
            <div className="flex flex-col items-center px-2">
              <span className="text-sm font-medium">{grams}g</span>
              <span className="text-[10px] text-muted-foreground leading-none">{formatCurrency(calculatePrice(grams))}</span>
            </div>
            <button
              onClick={handleIncrease}
              disabled={grams >= MAX_GRAMS}
              className="p-2 rounded-full hover:bg-muted disabled:opacity-50 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <Button 
            className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
            onClick={handleAddToCart}
          >
            {isAdded ? "Added to Bag" : "Add to Bag"}
          </Button>
        </div>
      </div>

      <div className="flex flex-col space-y-2 px-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">
            {product.name}
          </h3>
          <span className="font-medium text-foreground whitespace-nowrap">
            {formatCurrency(calculatePrice(MIN_GRAMS * 10))} <span className="text-xs text-muted-foreground font-normal">/ 100g</span>
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Mobile controls (visible only on small screens) */}
        <div className="mt-4 flex flex-col gap-3 md:hidden">
          <div className="flex items-center justify-between border rounded-full p-1">
            <button
              onClick={handleDecrease}
              disabled={grams <= MIN_GRAMS}
              className="p-2 rounded-full hover:bg-muted disabled:opacity-50 transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <div className="flex flex-col items-center">
              <span className="text-sm font-medium">{grams}g</span>
            </div>
            <button
              onClick={handleIncrease}
              disabled={grams >= MAX_GRAMS}
              className="p-2 rounded-full hover:bg-muted disabled:opacity-50 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <Button 
            className="w-full rounded-full"
            variant={isAdded ? "secondary" : "default"}
            onClick={handleAddToCart}
          >
            {isAdded ? "Added to Bag" : `Add to Bag • ${formatCurrency(calculatePrice(grams))}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
