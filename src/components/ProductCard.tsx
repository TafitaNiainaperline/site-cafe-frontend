import { Link } from "wouter";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Product } from "@workspace/api-client-react/src/generated/api.schemas";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      productId: product.id,
      productName: product.name,
      priceCents: product.priceCents,
      quantity: 1,
      imageUrl: product.imageUrl,
    });
    toast({
      title: "Ajouté au panier",
      description: `${product.name} a été ajouté à votre panier.`,
    });
  };

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-card rounded-lg overflow-hidden border border-card-border hover-elevate transition-all duration-300 h-full flex flex-col">
        <div className="aspect-[4/5] overflow-hidden bg-muted relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
            loading="lazy"
          />
          {product.featured && (
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              En Vedette
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col flex-1">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
            {product.origin} &bull; {product.category}
          </div>
          <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-1">
            {product.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <span className="font-medium text-lg">
              {formatPrice(product.priceCents)}
            </span>
            <Button
              size="sm"
              variant="secondary"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={handleAdd}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              Ajouter
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
