import { useParams, Link } from "wouter";
import { useState } from "react";
import { useGetProduct, getGetProductQueryKey } from "@workspace/api-client-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Minus, Plus, ShoppingBag, ChevronLeft, Check } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id, 10);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading, isError } = useGetProduct(productId, {
    query: {
      enabled: !!productId,
      queryKey: getGetProductQueryKey(productId),
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="aspect-square rounded-lg w-full" />
          <div className="space-y-6">
            <Skeleton className="h-8 w-1/4" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Produit introuvable</h2>
        <Button asChild>
          <Link href="/shop">Retour à la boutique</Link>
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      productName: product.name,
      priceCents: product.priceCents,
      quantity,
      imageUrl: product.imageUrl,
    });
    toast({
      title: "Ajouté au panier",
      description: `${quantity}x ${product.name} a été ajouté à votre panier.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <Link href="/shop" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
        <ChevronLeft className="w-4 h-4 mr-1" /> Retour à la boutique
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
        {/* Product Image */}
        <div className="relative aspect-square md:aspect-[4/5] bg-muted rounded-xl overflow-hidden border border-border">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.featured && (
            <div className="absolute top-6 left-6 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
              En Vedette
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col h-full">
          <div className="mb-2 flex items-center gap-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            <span>{product.origin}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span>{product.category}</span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
          
          <div className="text-2xl font-medium mb-8">
            {formatPrice(product.priceCents)}
            <span className="text-sm font-normal text-muted-foreground ml-2">/ {product.weightGrams}g</span>
          </div>

          <div className="prose prose-neutral dark:prose-invert max-w-none mb-8 text-lg text-muted-foreground leading-relaxed">
            <p>{product.description}</p>
          </div>

          <Separator className="mb-8" />

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Torréfaction</h4>
              <p className="font-medium text-lg">{product.roastLevel}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1 uppercase tracking-wider">Stock</h4>
              <div className="flex items-center gap-2 font-medium text-lg">
                {product.stock > 0 ? (
                  <><Check className="w-5 h-5 text-green-500" /> En stock</>
                ) : (
                  <span className="text-destructive">Rupture de stock</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-auto space-y-6 bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Quantité</span>
              <div className="flex items-center border border-input rounded-md bg-background">
                <button
                  className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-12 text-center font-medium">{quantity}</div>
                <button
                  className="w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors disabled:opacity-50"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={product.stock <= quantity}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full h-14 text-lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Ajouter au panier
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
