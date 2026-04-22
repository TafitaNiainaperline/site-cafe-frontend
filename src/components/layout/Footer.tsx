import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4 md:col-span-2">
          <h3 className="font-serif text-2xl font-bold">Crequi</h3>
          <p className="text-primary-foreground/70 max-w-sm">
            Torréfacteur artisanal passionné. Nous sourçons les meilleurs grains du monde pour vous offrir une expérience café inoubliable, torréfiés avec soin dans notre atelier.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium">Boutique</h4>
          <nav className="flex flex-col gap-2 text-primary-foreground/70">
            <Link href="/shop" className="hover:text-primary-foreground transition-colors">Tous les cafés</Link>
            <Link href="/shop?category=Single%20Origin" className="hover:text-primary-foreground transition-colors">Origine Pure</Link>
            <Link href="/shop?category=Blend" className="hover:text-primary-foreground transition-colors">Assemblages</Link>
          </nav>
        </div>

        <div className="space-y-4">
          <h4 className="font-serif text-lg font-medium">Légal</h4>
          <nav className="flex flex-col gap-2 text-primary-foreground/70">
            <span className="cursor-not-allowed">Mentions légales</span>
            <span className="cursor-not-allowed">CGV</span>
            <span className="cursor-not-allowed">Politique de confidentialité</span>
          </nav>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-primary-foreground/10 text-center text-primary-foreground/50 text-sm">
        &copy; {new Date().getFullYear()} Crequi Torréfacteur. Tous droits réservés.
      </div>
    </footer>
  );
}
