import { Container } from './Layout';

export const Footer = () => {
  return (
    <footer className="border-t border-zinc-900/50 py-24 mt-24 bg-lab-black">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start gap-16">
          
          {/* Contact Section */}
          <div className="space-y-8">
            <div>
              <div className="text-lab-amber font-mono text-sm uppercase tracking-[0.3em] mb-6 amber-glow">
                Connect
              </div>
              
              {/* Large, Readable Social Links */}
              <div className="flex flex-wrap gap-x-12 gap-y-6 font-mono text-lg uppercase tracking-widest">
                <a 
                  href="kari5257@colorado.edu" 
                  className="text-zinc-300 hover:text-lab-amber transition-colors underline underline-offset-[12px] decoration-zinc-800 hover:decoration-lab-amber"
                >
                  Email
                </a>
                <a 
                  href="https://github.com/KadenR-Git" 
                  className="text-zinc-300 hover:text-lab-amber transition-colors underline underline-offset-[12px] decoration-zinc-800 hover:decoration-lab-amber"
                >
                  GitHub
                </a>
                <a 
                  href="https://www.linkedin.com/in/kaden-ritzer-b41397308/" 
                  className="text-zinc-300 hover:text-lab-amber transition-colors underline underline-offset-[12px] decoration-zinc-800 hover:decoration-lab-amber"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* System Info / Metadata */}
          <div className="flex flex-col md:items-end self-end md:self-auto space-y-2">
            <div className="text-zinc-500 font-mono text-xs uppercase tracking-[0.2em]">
              Status: <span className="text-lab-amber opacity-80 animate-pulse">Live_Signal</span>
            </div>
            <div className="text-zinc-700 font-mono text-[10px] uppercase tracking-[0.4em]">
              © Kaden Ritzer // 2026
            </div>
          </div>

        </div>
      </Container>
    </footer>
  );
};