import { useParams, Link } from "wouter";
import { useGetOrder, getGetOrderQueryKey } from "@workspace/api-client-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Package, Truck, ArrowRight } from "lucide-react";

export function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const orderId = parseInt(id, 10);

  const { data: order, isLoading, isError } = useGetOrder(orderId, {
    query: {
      enabled: !!orderId,
      queryKey: getGetOrderQueryKey(orderId),
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 max-w-3xl">
        <Skeleton className="h-12 w-3/4 mx-auto mb-12" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Commande introuvable</h2>
        <Button asChild>
          <Link href="/shop">Retour à la boutique</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Merci pour votre commande!</h1>
        <p className="text-xl text-muted-foreground">
          Votre commande #{order.id} a été confirmée.
        </p>
      </div>

      <div className="bg-card rounded-xl border border-border p-8 mb-8">
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" /> Informations
            </h3>
            <p className="text-muted-foreground text-sm space-y-1">
              <span className="block">Date: {new Date(order.createdAt).toLocaleDateString('fr-FR')}</span>
              <span className="block">Email: {order.customerEmail}</span>
              <span className="block">Statut: <span className="font-medium text-foreground uppercase text-xs tracking-wider">{order.status}</span></span>
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" /> Livraison
            </h3>
            <p className="text-muted-foreground text-sm space-y-1">
              <span className="block">{order.customerName}</span>
              <span className="block">{order.shippingAddress}</span>
            </p>
          </div>
        </div>

        <Separator className="mb-8" />

        <h3 className="font-bold text-lg mb-4">Articles</h3>
        <div className="space-y-4 mb-8">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <span className="font-medium bg-muted w-8 h-8 flex items-center justify-center rounded-md text-sm">{item.quantity}x</span>
                <span className="font-medium">{item.productName}</span>
              </div>
              <span className="text-muted-foreground font-medium">{formatPrice(item.priceCents * item.quantity)}</span>
            </div>
          ))}
        </div>

        <Separator className="mb-6" />

        <div className="flex justify-between items-center">
          <span className="font-bold text-xl">Total Payé</span>
          <span className="font-bold text-2xl text-primary">{formatPrice(order.totalCents)}</span>
        </div>
      </div>

      <div className="text-center">
        <Button size="lg" asChild variant="outline">
          <Link href="/shop">
            Continuer vos achats <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
