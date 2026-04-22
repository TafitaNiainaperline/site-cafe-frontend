import { Link } from "wouter";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Cart() {
  const { items, updateQuantity, removeFromCart, totalCents } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 text-center max-w-lg">
        <div className="bg-card border border-border rounded-2xl p-12 hover-elevate">
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
            <Trash2 className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="font-serif text-3xl font-bold mb-4">Votre panier est vide</h2>
          <p className="text-muted-foreground mb-8">
            Découvrez nos cafés fraîchement torréfiés et trouvez votre prochain favori.
          </p>
          <Button size="lg" asChild className="w-full">
            <Link href="/shop">Explorer la boutique</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-12">Votre Panier</h1>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="w-full lg:w-2/3 space-y-6">
          {items.map((item) => (
            <div
              key={item.productId}
              className="flex flex-col sm:flex-row items-center gap-6 p-4 md:p-6 bg-card rounded-xl border border-border"
            >
              <Link href={`/products/${item.productId}`} className="w-full sm:w-32 h-32 flex-shrink-0">
                <img
                  src={item.imageUrl}
                  alt={item.productName}
                  className="w-full h-full object-cover rounded-lg border border-border"
                />
              </Link>
              
              <div className="flex-1 flex flex-col sm:flex-row justify-between w-full gap-4">
                <div className="space-y-1">
                  <Link href={`/products/${item.productId}`} className="font-serif text-xl font-bold hover:text-primary transition-colors">
                    {item.productName}
                  </Link>
                  <div className="text-muted-foreground font-medium">
                    {formatPrice(item.priceCents)}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <div className="flex items-center border border-input rounded-md bg-background">
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <div className="w-10 text-center font-medium text-sm">{item.quantity}</div>
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors"
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div className="font-bold text-lg w-24 text-right">
                    {formatPrice(item.priceCents * item.quantity)}
                  </div>

                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-2"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-1/3 bg-card p-8 rounded-xl border border-border sticky top-24">
          <h2 className="font-serif text-2xl font-bold mb-6">Résumé de la commande</h2>
          
          <div className="space-y-4 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sous-total</span>
              <span className="font-medium">{formatPrice(totalCents)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Livraison</span>
              <span className="font-medium">{totalCents > 5000 ? "Gratuite" : formatPrice(500)}</span>
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="flex justify-between items-center mb-8">
            <span className="font-bold text-lg">Total</span>
            <span className="font-bold text-2xl">
              {formatPrice(totalCents + (totalCents > 5000 ? 0 : 500))}
            </span>
          </div>

          <Button size="lg" className="w-full h-14 text-lg" asChild>
            <Link href="/checkout">
              Commander <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
          
          <p className="text-center text-sm text-muted-foreground mt-4">
            Livraison offerte à partir de 50€ d'achat.
          </p>
        </div>
      </div>
    </div>
  );
}
