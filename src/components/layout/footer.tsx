import Link from 'next/link';
import { ToothIcon } from '@/components/icons/tooth-icon';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card border-t" id="contato">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-foreground mb-4">
              <ToothIcon className="h-8 w-8 text-primary" />
              <span className="font-headline">Meu Dente Digital</span>
            </Link>
            <p className="text-muted-foreground text-sm">Cuidando do seu sorriso com tecnologia e carinho.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li><Link href="#inicio" className="text-muted-foreground hover:text-primary transition-colors">Início</Link></li>
              <li><Link href="#servicos" className="text-muted-foreground hover:text-primary transition-colors">Serviços</Link></li>
              <li><Link href="#equipe" className="text-muted-foreground hover:text-primary transition-colors">Equipe</Link></li>
              <li><Link href="#agendar" className="text-muted-foreground hover:text-primary transition-colors">Agendar</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contato</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="text-sm">Rua Fictícia, 123, Cidade, Estado</li>
              <li className="text-sm">(11) 99999-8888</li>
              <li className="text-sm">contato@meudente.com</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Siga-nos</h3>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin /></Link>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Meu Dente Digital. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
