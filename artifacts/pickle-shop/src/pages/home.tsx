import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Leaf, Clock, Droplets } from "lucide-react";
import { PRODUCTS } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredProducts = activeCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Artisanal pickles in glass jars" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center flex flex-col items-center animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <span className="text-white/80 font-medium tracking-[0.2em] uppercase text-sm mb-6">Heritage Preserves</span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl mb-8">
            Time, Salt, and <br/> Unhurried Craft.
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl font-light mb-12 leading-relaxed">
            Cold-pressed mustard oil, sun-dried heirloom spices, and generational patience. 
            Elevate your everyday meals with unapologetic flavor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="rounded-full px-8 h-14 text-base font-medium bg-white text-black hover:bg-white/90 transition-transform hover:scale-105"
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Shop Collection
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 h-14 text-base font-medium border-white text-white hover:bg-white/10 hover:text-white backdrop-blur-sm"
            >
              Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Feature highlight section */}
      <section id="process" className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-primary mb-2">
                <Leaf className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl font-medium">Heirloom Sourcing</h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm">
                We partner with independent farms to source specific vegetable varietals chosen for crunch and flavor retention.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-primary mb-2">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl font-medium">Slow Maturation</h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm">
                Never hurried. Our preserves are sun-cured for weeks in glass urns to develop deep, complex umami notes naturally.
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-primary mb-2">
                <Droplets className="h-8 w-8" />
              </div>
              <h3 className="font-serif text-2xl font-medium">Cold-Pressed Oils</h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm">
                Submerged in virgin, unrefined mustard and sesame oils to preserve texture, color, and nutritional integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-muted/30 border-t border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="space-y-4 max-w-2xl">
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                The Collection
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our signature preserves, available in custom quantities to suit your pantry. 
                Prices dynamically adjust based on weight.
              </p>
            </div>
            
            {/* Filter */}
            <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 hide-scrollbar gap-2 w-full md:w-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category 
                      ? "bg-foreground text-background shadow-md" 
                      : "bg-background border border-border/50 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Story/Editorial Section */}
      <section id="story" className="py-32 bg-primary text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 max-w-xl">
              <h2 className="font-serif text-4xl md:text-6xl font-bold tracking-tight leading-tight">
                Not a condiment.<br/>An ingredient.
              </h2>
              <div className="space-y-6 text-primary-foreground/80 text-lg font-light leading-relaxed">
                <p>
                  Most modern pickles are hurried through acetic acid baths to rush them to shelves. We believe in the old ways.
                </p>
                <p>
                  A teaspoon of our heritage mango preserve can transform a simple bowl of rice and lentils into a feast. Our spiced cauliflower adds instant depth to roasted vegetables or flatbreads. 
                </p>
              </div>
              <Button 
                variant="outline" 
                className="mt-4 rounded-full px-8 h-12 text-base font-medium border-primary-foreground/30 hover:bg-primary-foreground hover:text-primary transition-colors"
              >
                Read Our Story
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-full bg-accent/20 absolute -inset-8 blur-3xl"></div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="/mango.png" 
                  alt="Process of making pickles" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
