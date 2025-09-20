import { Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from './ui/button';
import Link from 'next/link';

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413C23.994 18.663 18.659 24 .057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 4.315 1.731 6.086l-1.847 6.733 6.967-1.733zm.225-4.424c-.636-.315-3.756-1.848-4.34-2.043-.582-.195-.996-.298-1.413.298-.418.595-1.65 1.98-2.029 2.393-.379.413-.756.465-1.413.15-.657-.315-2.776-1.023-5.287-3.26-.19-.174-.38-.347-.568-.53-.413-.413-.827-.827-1.24-1.24-.196-.196-.393-.393-.589-.59-.414-.413-.827-.827-1.241-1.241-.196-.196-.393-.392-.59-.589-.413-.414-.827-.827-1.241-1.241-.196-.196-.393-.392-.59-.589-.414-.413-.827-.827-1.24-1.24l-.012-.012c-.175-.182-.35-.363-.526-.552-.413-.413-.827-.826-1.24-1.24-.196-.196-.393-.393-.59-.589l-.011-.012c-.183-.175-.364-.35-.552-.527-.413-.413-.827-.826-1.24-1.24-.196-.196-.393-.393-.589-.589-.414-.413-.827-.827-1.241-1.24-.197-.196-.393-.393-.59-.589-.413-.413-.827-.827-1.24-1.24l-.013-.012c-1.958-2.039-3.238-4.347-3.929-6.391.315.657.63 1.313.945 1.97.195.418.39 1.414.827 1.831.437.417.854.465 1.17.513.315.048.582.048.854.048.271 0 .542 0 .813-.048.271-.048 2.029-.996 2.344-1.98.315-.984.315-1.848.217-2.043-.098-.195-.294-.298-.582-.493l-1.12-1.071c-.582-.582-.582-1.165 0-1.748.582-.582 1.165-.582 1.748 0l1.071 1.12c.195.195.493.39.78.582.984.315 1.98.315 2.964.098.195-.098.298-.294.493-.582l1.071-1.12c.582-.582 1.165-.582 1.748 0 .582.582.582 1.165 0 1.748l-1.12 1.071c-.195.195-.39.493-.582.78-.984.315-1.98.315-2.964.098-.195-.098-.298-.294-.493-.582l-1.071-1.12c-.582-.582-1.165-.582-1.748 0-.582.582-.582 1.165 0 1.748l1.12 1.071c.195.195.39.493.582.78.984.315 1.98.315 2.964.098.195-.098.298-.294.493-.582l1.071-1.12c.582-.582 1.165-.582 1.748 0 .582.582.582 1.165 0 1.748l-1.12 1.071c-.195.195-.39.493-.582.78z"/></svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.07-1.645-.07-4.85s.012-3.585.07-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.415 2.175 8.796 2.163 12 2.163m0-1.646c-3.273 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.675-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.675.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.675.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.53 15.273.517 12 .517z"></path><path d="M12 7.247c-2.623 0-4.753 2.13-4.753 4.753s2.13 4.753 4.753 4.753 4.753-2.13 4.753-4.753S14.623 7.247 12 7.247zm0 7.869c-1.723 0-3.116-1.393-3.116-3.116s1.393-3.116 3.116-3.116 3.116 1.393 3.116 3.116-1.393 3.116-3.116-3.116z"></path><circle cx="16.948" cy="7.052" r="1.144"></circle></svg>
);


export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border-color bg-white/80 px-6 py-4 backdrop-blur-lg">
      <div className="mx-auto flex max-w-5xl items-center gap-4">
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 hover:bg-border-color">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-text-secondary">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                </svg>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 rounded-xl border-border-color shadow-lg" align="start">
              <DropdownMenuItem asChild>
                  <Link href="https://wa.me/919954487795" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2.5 text-sm font-medium text-text-primary focus:bg-accent focus:text-primary rounded-lg">
                    <WhatsAppIcon />
                    <span>WhatsApp</span>
                  </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                  <Link href="https://www.instagram.com/bikram.m1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-2.5 text-sm font-medium text-text-primary focus:bg-accent focus:text-primary rounded-lg">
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
