import { useLocation, useSearch } from "wouter";
import { useListProducts, useListCategories, useListOrigins } from "@workspace/api-client-react";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export function Shop() {
  const [, setLocation] = useLocation();
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const categoryFilter = searchParams.get("category") || undefined;
  const originFilter = searchParams.get("origin") || undefined;

  const { data: products, isLoading } = useListProducts({
    category: categoryFilter,
    origin: originFilter,
  });

  const { data: categories } = useListCategories();
  const { data: origins } = useListOrigins();

  const handleFilterChange = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchString);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    setLocation(`/shop?${params.toString()}`);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <div className="mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Notre Boutique</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Découvrez notre collection complète de cafés fraîchement torréfiés.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Filtres</h3>
            {(categoryFilter || originFilter) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation("/shop")}
                className="text-muted-foreground hover:text-foreground mb-4 -ml-3"
              >
                Effacer les filtres
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Catégorie</h4>
            <div className="space-y-2">
              <button
                className={`block text-left w-full text-sm py-1 ${!categoryFilter ? 'font-bold text-primary' : 'text-foreground hover:text-primary'}`}
                onClick={() => handleFilterChange('category', null)}
              >
                Toutes les catégories
              </button>
              {(Array.isArray(categories) ? categories : []).map((cat) => (
                <button
                  key={cat.category}
                  className={`block text-left w-full text-sm py-1 ${categoryFilter === cat.category ? 'font-bold text-primary' : 'text-foreground hover:text-primary'}`}
                  onClick={() => handleFilterChange('category', cat.category)}
                >
                  {cat.category} ({cat.count})
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">Origine</h4>
            <div className="space-y-2">
              <button
                className={`block text-left w-full text-sm py-1 ${!originFilter ? 'font-bold text-primary' : 'text-foreground hover:text-primary'}`}
                onClick={() => handleFilterChange('origin', null)}
              >
                Toutes les origines
              </button>
              {(Array.isArray(origins) ? origins : []).map((org) => (
                <button
                  key={org.origin}
                  className={`block text-left w-full text-sm py-1 ${originFilter === org.origin ? 'font-bold text-primary' : 'text-foreground hover:text-primary'}`}
                  onClick={() => handleFilterChange('origin', org.origin)}
                >
                  {org.origin} ({org.count})
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[4/5] w-full rounded-lg" />
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card rounded-lg border border-border">
              <h3 className="text-xl font-medium mb-2">Aucun café trouvé</h3>
              <p className="text-muted-foreground">Essayez de modifier vos filtres.</p>
              <Button
                variant="outline"
                onClick={() => setLocation("/shop")}
                className="mt-6"
              >
                Voir tous les cafés
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
