import Link from 'next/link';
import { Leaf } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary hover:opacity-80 transition-opacity">
          <Leaf className="h-6 w-6" />
          <span>PanchaSched</span>
        </Link>
      </div>
    </header>
  );
}
