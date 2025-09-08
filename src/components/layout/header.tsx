'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import { ToothIcon } from '@/components/icons/tooth-icon';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#agendar', label: 'Agendar' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-zinc-800 shadow-md' : 'bg-zinc-800'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white">
            <ToothIcon className="h-8 w-8 text-primary" />
            <span className="font-headline">Meu Dente Digital</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-primary transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button asChild className="hidden lg:flex">
              <Link href="#agendar">Agendar Consulta</Link>
            </Button>
            <div className="lg:hidden">
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white hover:text-primary hover:bg-zinc-700">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Abrir menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-zinc-800 p-0 text-white border-l-zinc-700">
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between p-6 border-b border-b-zinc-700">
                      <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
                        <ToothIcon className="h-7 w-7 text-primary" />
                        <span className="font-headline">Meu Dente Digital</span>
                      </Link>
                       <SheetTrigger asChild>
                         <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)} className="hover:bg-zinc-700">
                            <X className="h-6 w-6" />
                            <span className="sr-only">Fechar menu</span>
                          </Button>
                        </SheetTrigger>
                    </div>
                    <nav className="flex-1 flex flex-col gap-6 p-6">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="text-2xl font-medium text-white/80 hover:text-primary transition-colors"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                    <div className="p-6 border-t border-t-zinc-700">
                      <Button asChild className="w-full" size="lg">
                        <Link href="#agendar" onClick={() => setIsMenuOpen(false)}>Agendar Consulta</Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
