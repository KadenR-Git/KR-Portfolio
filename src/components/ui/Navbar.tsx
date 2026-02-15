import Link from 'next/link';
import { Container } from './Layout';

export const Navbar = () => {
  return (
    <nav className="border-b border-zinc-900/50 py-6 sticky top-0 bg-lab-black/80 backdrop-blur-md z-50">
      <Container>
        <div className="flex justify-between items-center">
          {/* Brand Name - High Prominence */}
          <Link href="/" className="font-mono text-lab-amber text-xl font-bold tracking-tighter hover:amber-glow transition-all">
            KADEN RITZER - ECE
          </Link>
          
          {/* Navigation Links - Centered vertically via items-center */}
          <div className="flex items-center gap-10 text-sm font-mono uppercase tracking-[0.15em]">
            <Link href="/projects" className="text-zinc-400 hover:text-lab-amber transition-colors">
              Projects
            </Link>
            <Link href="/lab-notes" className="text-zinc-400 hover:text-lab-amber transition-colors">
              Lab Notes
            </Link>
            {/*<Link href="/about" className="text-zinc-400 hover:text-lab-amber transition-colors">
              About
            </Link>*/}
            
            {/* The Resume Button - Balanced Padding */}
            <Link 
              href="/resume" 
              className="text-lab-amber border border-lab-amber/40 px-6 py-2.5 hover:bg-lab-amber hover:text-black transition-all font-bold"
            >
              Resume
            </Link>
          </div>
        </div>
      </Container>
    </nav>
  );
};