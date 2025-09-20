import { MoreVertical, Instagram, MessageCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from './ui/button';
import Link from 'next/link';

const WhatsAppIcon = () => (
  <MessageCircle size={20} />
);

const InstagramIcon = () => (
  <Instagram size={20} />
);

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border-color bg-white/80 px-6 py-4 backdrop-blur-lg">
      <div className="mx-auto flex max-w-5xl items-center gap-4">
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-border-color">
                <MoreVertical className="h-6 w-6 text-text-secondary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 rounded-xl border-border-color shadow-lg" align="start">
              <DropdownMenuItem asChild>
                  <Link href="https://wa.me/919954487795" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2.5 text-sm font-medium text-text-primary focus:bg-accent focus:text-primary rounded-lg cursor-pointer">
                    <WhatsAppIcon />
                    <span>WhatsApp</span>
                  </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                  <Link href="https://www.instagram.com/bikram.m1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2.5 text-sm font-medium text-text-primary focus:bg-accent focus:text-primary rounded-lg cursor-pointer">
                    <InstagramIcon />
                    <span>Instagram</span>
                  </Link>
              </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <h1 className="text-xl font-bold text-text-primary">
          Previous Year Question Papers
        </h1>
      </div>
    </header>
  );
}
