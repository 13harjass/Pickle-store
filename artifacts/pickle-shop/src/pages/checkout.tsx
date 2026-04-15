import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useCart } from "@/hooks/use-cart";
import { formatCurrency, calculatePrice } from "@/lib/data";

export default function CheckoutPage() {
  const { items, cartTotal } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const shippingCost = items.length > 0 ? 8.50 : 0;
  const taxCost = cartTotal * 0.08; // 8% tax
  const grandTotal = cartTotal + shippingCost + taxCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full text-center space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-8">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
              <path d="M20 6 9 17l-5-5"/>
            </svg>
          </div>
          <h1 className="font-serif text-4xl font-bold text-foreground tracking-tight">Order Confirmed</h1>
          <p className="text-muted-foreground leading-relaxed">
            Thank you for your purchase. Your artisanal preserves are being carefully packed and will ship shortly.
          </p>
          <div className="pt-8">
            <Link href="/">
              <Button className="rounded-full px-8 py-6 text-base w-full sm:w-auto">
                Return to Store
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="mb-12">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ChevronRight className="h-4 w-4 rotate-180 mr-1" />
          Back to Store
        </Link>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-foreground tracking-tight">Checkout</h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-10">
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Contact */}
            <div className="space-y-6">
              <h2 className="text-xl font-medium tracking-tight border-b pb-4">Contact Information</h2>
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email address</Label>
                  <Input id="email" type="email" placeholder="you@example.com" required className="h-12 bg-background" />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div className="space-y-6">
              <h2 className="text-xl font-medium tracking-tight border-b pb-4">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first-name">First name</Label>
                  <Input id="first-name" required className="h-12 bg-background" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last name</Label>
                  <Input id="last-name" required className="h-12 bg-background" />
                </div>
                <div className="grid gap-2 col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" required className="h-12 bg-background" />
                </div>
                <div className="grid gap-2 col-span-2 sm:col-span-1">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" required className="h-12 bg-background" />
                </div>
                <div className="grid gap-2 col-span-2 sm:col-span-1">
                  <Label htmlFor="postal-code">Postal code</Label>
                  <Input id="postal-code" required className="h-12 bg-background" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="space-y-6">
              <h2 className="text-xl font-medium tracking-tight border-b pb-4">Payment Method</h2>
              <RadioGroup defaultValue="card" className="gap-4">
                <div className="flex items-center space-x-2 border rounded-lg p-4 cursor-pointer hover:border-primary transition-colors bg-card">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer flex justify-between items-center">
                    <span>Credit Card</span>
                    <div className="flex gap-1">
                      <div className="w-8 h-5 bg-muted rounded border flex items-center justify-center text-[8px] font-bold">VISA</div>
                      <div className="w-8 h-5 bg-muted rounded border flex items-center justify-center text-[8px] font-bold">MC</div>
                    </div>
                  </Label>
                </div>
              </RadioGroup>

              <div className="grid gap-4 p-6 border rounded-lg bg-card mt-4">
                <div className="grid gap-2">
                  <Label htmlFor="card-number">Card number</Label>
                  <Input id="card-number" placeholder="0000 0000 0000 0000" className="h-12 font-mono" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="expiry">Expiration date</Label>
                    <Input id="expiry" placeholder="MM/YY" className="h-12" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="cvc">Security code</Label>
                    <Input id="cvc" placeholder="CVC" className="h-12" />
                  </div>
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full rounded-full h-14 text-lg font-medium"
              disabled={items.length === 0 || isSubmitting}
              data-testid="button-place-order"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Pay {formatCurrency(grandTotal)}
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 bg-card border rounded-2xl p-6 md:p-8 sticky top-24">
          <h2 className="font-serif text-2xl font-medium tracking-tight mb-6">Order Summary</h2>
          
          <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
            {items.length === 0 ? (
              <p className="text-muted-foreground text-sm py-4">Your bag is empty.</p>
            ) : (
              items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="relative h-16 w-16 shrink-0 rounded-md border bg-muted overflow-hidden">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute -top-2 -right-2 bg-muted text-xs font-medium w-5 h-5 rounded-full flex items-center justify-center border">
                      1
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-center">
                    <h4 className="font-medium text-sm leading-tight">{item.product.name}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{item.grams}g</p>
                  </div>
                  <p className="font-medium text-sm flex items-center">
                    {formatCurrency(calculatePrice(item.grams))}
                  </p>
                </div>
              ))
            )}
          </div>

          <Separator className="my-6" />

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{formatCurrency(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">{items.length > 0 ? formatCurrency(shippingCost) : "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Tax</span>
              <span className="font-medium">{items.length > 0 ? formatCurrency(taxCost) : "—"}</span>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="flex justify-between items-end">
            <div>
              <p className="font-medium text-lg">Total</p>
              <p className="text-xs text-muted-foreground">USD</p>
            </div>
            <span className="font-serif text-3xl font-bold tracking-tight" data-testid="text-grand-total">
              {formatCurrency(grandTotal)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
