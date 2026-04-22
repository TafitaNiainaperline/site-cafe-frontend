import { Link } from "wouter";
import { useListFeaturedProducts, useListCategories, useListOrigins } from "@workspace/api-client-react";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Coffee, Globe2, Leaf } from "lucide-react";
import heroImg from "@/assets/images/hero.png";
import storyImg from "@/assets/images/story.png";

export function Home() {
  const { data: featuredProducts, isLoading: isLoadingFeatured } = useListFeaturedProducts();
  const { data: categories } = useListCategories();
  const { data: origins } = useListOrigins();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Verser du café"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <span className="text-white/80 font-medium tracking-widest uppercase text-sm mb-4 block">
            Torréfacteur Artisanal
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight">
            Le café de spécialité, torréfié avec passion.
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            Découvrez notre sélection de grains exceptionnels, sourcés de manière éthique et torréfiés avec soin dans notre atelier.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" asChild className="text-lg px-8 h-14">
              <Link href="/shop">Explorer nos cafés</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 h-14 bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white">
              <Link href="/shop?category=Single%20Origin">Origine Pure</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">En Vedette</h2>
              <p className="text-muted-foreground max-w-2xl">
                Nos torréfactions préférées du moment, fraîchement préparées pour vous.
              </p>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex">
              <Link href="/shop">
                Voir tout <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoadingFeatured || !Array.isArray(featuredProducts)
              ? Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="aspect-[4/5] w-full rounded-lg" />
                    <Skeleton className="h-6 w-2/3" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))
              : featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild>
              <Link href="/shop">Voir tout</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <img
                src={storyImg}
                alt="Notre torréfacteur"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
                L'art de la torréfaction.
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Chez Crequi, nous pensons que le café est plus qu'une simple boisson matinale. C'est un rituel, un moment de calme, et l'aboutissement du travail de dizaines de personnes passionnées.
                </p>
                <p>
                  De la ferme à la tasse, nous sélectionnons méticuleusement chaque grain pour son profil de saveur unique. Notre processus de torréfaction douce et contrôlée permet de révéler les notes délicates et subtiles de chaque origine.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border">
                <div>
                  <Globe2 className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-2">Sourcing Éthique</h4>
                  <p className="text-sm text-muted-foreground">En direct des producteurs, à un prix juste.</p>
                </div>
                <div>
                  <Coffee className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-2">Torréfaction Fraîche</h4>
                  <p className="text-sm text-muted-foreground">Torréfié à la commande, chaque semaine.</p>
                </div>
                <div>
                  <Leaf className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-2">Qualité Premium</h4>
                  <p className="text-sm text-muted-foreground">Uniquement des grains notés 85+.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore by Category/Origin */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Explorer</h2>
            <p className="text-muted-foreground">Trouvez le café parfait selon vos préférences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-semibold border-b border-border pb-4">Par Catégorie</h3>
              <div className="grid gap-4">
                {(Array.isArray(categories) ? categories : []).map((cat) => (
                  <Link
                    key={cat.category}
                    href={`/shop?category=${encodeURIComponent(cat.category)}`}
                    className="flex items-center justify-between p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors hover-elevate group"
                  >
                    <span className="font-medium text-lg group-hover:text-primary transition-colors">{cat.category}</span>
                    <span className="text-muted-foreground bg-muted px-3 py-1 rounded-full text-sm">
                      {cat.count} cafés
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-semibold border-b border-border pb-4">Par Origine</h3>
              <div className="grid gap-4">
                {(Array.isArray(origins) ? origins : []).map((org) => (
                  <Link
                    key={org.origin}
                    href={`/shop?origin=${encodeURIComponent(org.origin)}`}
                    className="flex items-center justify-between p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors hover-elevate group"
                  >
                    <span className="font-medium text-lg group-hover:text-primary transition-colors">{org.origin}</span>
                    <span className="text-muted-foreground bg-muted px-3 py-1 rounded-full text-sm">
                      {org.count} cafés
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
