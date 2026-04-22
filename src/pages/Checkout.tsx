import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useCart } from "@/context/CartContext";
import { useCreateOrder } from "@workspace/api-client-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  customerEmail: z.string().email("Adresse email invalide"),
  shippingAddress: z.string().min(10, "L'adresse complète est requise"),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export function Checkout() {
  const [, setLocation] = useLocation();
  const { items, totalCents, clearCart } = useCart();
  const createOrder = useCreateOrder();

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      shippingAddress: "",
    },
  });

  if (items.length === 0) {
    setLocation("/cart");
    return null;
  }

  const shipping = totalCents > 5000 ? 0 : 500;
  const finalTotal = totalCents + shipping;

  const onSubmit = (data: CheckoutValues) => {
    createOrder.mutate(
      {
        data: {
          ...data,
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
          })),
        },
      },
      {
        onSuccess: (order) => {
          clearCart();
          setLocation(`/order/${order.id}`);
        },
      }
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-12">Validation de Commande</h1>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="w-full lg:w-2/3">
          <div className="bg-card p-8 rounded-xl border border-border">
            <h2 className="font-serif text-2xl font-bold mb-6">Détails de livraison</h2>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom Complet</FormLabel>
                      <FormControl>
                        <Input placeholder="Jean Dupont" className="h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="customerEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Adresse Email</FormLabel>
                      <FormControl>
                        <Input placeholder="jean@exemple.com" type="email" className="h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="shippingAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Adresse de Livraison</FormLabel>
                      <FormControl>
                        <Input placeholder="123 Rue du Café, 75001 Paris" className="h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg mt-8"
                  disabled={createOrder.isPending}
                >
                  {createOrder.isPending ? "Traitement en cours..." : "Confirmer et Payer"}
                </Button>
              </form>
            </Form>
          </div>
        </div>

        <div className="w-full lg:w-1/3 bg-muted/50 p-8 rounded-xl border border-border sticky top-24">
          <h2 className="font-serif text-2xl font-bold mb-6">Votre Commande</h2>
          
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-3">
                  <span className="font-medium">{item.quantity}x</span>
                  <span className="text-muted-foreground">{item.productName}</span>
                </div>
                <span className="font-medium">{formatPrice(item.priceCents * item.quantity)}</span>
              </div>
            ))}
          </div>

          <Separator className="mb-6" />

          <div className="space-y-4 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Sous-total</span>
              <span className="font-medium">{formatPrice(totalCents)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Livraison</span>
              <span className="font-medium">{shipping === 0 ? "Gratuite" : formatPrice(shipping)}</span>
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="flex justify-between items-center">
            <span className="font-bold text-lg">Total</span>
            <span className="font-bold text-2xl">{formatPrice(finalTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
