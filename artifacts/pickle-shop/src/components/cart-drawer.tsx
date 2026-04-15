import { useState, useEffect } from "react";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useLocation } from "wouter";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { GRAM_STEP, formatCurrency, calculatePrice } from "@/lib/data";

export function CartDrawer() {
  const { 
    items, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeFromCart, 
    cartTotal 
  } = useCart();
  
  const [location, setLocation] = useLocation();

  // Close cart on navigation
  useEffect(() => {
    setIsCartOpen(false);
  }, [location, setIsCartOpen]);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setLocation("/checkout");
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col bg-background/95 backdrop-blur-xl border-l-0 border-border/50">
        <SheetHeader className="text-left pb-4">
          <SheetTitle className="font-serif text-2xl">Your Bag</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4 pr-4 -mr-4 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-sm font-medium">Empty</span>
              </div>
              <div className="space-y-1">
                <p className="font-medium text-lg">Your bag is empty</p>
                <p className="text-muted-foreground text-sm">Discover our artisanal collection.</p>
              </div>
              <Button 
                variant="outline" 
                className="mt-4 rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 group" data-testid={`cart-item-${item.product.id}`}>
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-border/50 bg-card">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between">
                      <div className="space-y-1">
                        <h3 className="font-medium text-foreground leading-tight">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {item.grams}g
                        </p>
                      </div>
                      <p className="font-medium text-sm">
                        {formatCurrency(calculatePrice(item.grams))}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border rounded-full overflow-hidden bg-background">
                        <button
                          className="px-2 py-1 text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => updateQuantity(item.product.id, item.grams - GRAM_STEP)}
                          aria-label="Decrease quantity"
                          data-testid={`button-decrease-${item.product.id}`}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium">
                          {item.grams}
                        </span>
                        <button
                          className="px-2 py-1 text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => updateQuantity(item.product.id, item.grams + GRAM_STEP)}
                          aria-label="Increase quantity"
                          data-testid={`button-increase-${item.product.id}`}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        className="text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label="Remove item"
                        data-testid={`button-remove-${item.product.id}`}
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="flex-col pt-6 border-t sm:flex-col gap-4">
            <div className="flex justify-between text-base font-medium w-full">
              <p>Subtotal</p>
              <p data-testid="text-cart-total">{formatCurrency(cartTotal)}</p>
            </div>
            <p className="text-xs text-muted-foreground w-full text-center">
              Shipping and taxes calculated at checkout.
            </p>
            <Button 
              className="w-full rounded-full h-12 text-base font-medium group"
              onClick={handleCheckout}
              data-testid="button-checkout"
            >
              Checkout
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
