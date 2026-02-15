import { Container, Section } from '@/components/ui/Layout';

export default function Home() {
  return (
    <main className="font-sans">
      
      {/* 1. IDENTITY HERO: Name + Headshot + Bio */}
      <Section>
  <Container>
    <div className="flex flex-col md:flex-row gap-16 items-center pt-12">
      <div className="w-56 h-72 md:w-80 md:h-96 shrink-0 rotate-[-1deg] hover:rotate-0 transition-transform duration-500 shadow-2xl">
         <div className="w-full h-full border-[12px] border-zinc-100 bg-zinc-200 shadow-inner overflow-hidden relative rounded-sm">
            {/* The photo now looks more like a physical print on a desk */}
            <img src="KRPic.jpg" alt="Kaden Ritzer" className="object-cover w-full h-full sepia-[.2] contrast-[1.1]" />
         </div>
      </div>

      <div className="flex-1">
        <h1 className="text-5xl font-serif italic mb-6 text-stone-100">
          Hello, I'm <span className="text-lab-amber not-italic font-sans font-bold">Kaden</span>.
        </h1>
        <p className="text-stone-400 text-xl leading-relaxed font-light max-w-xl">
          I’m an ECE student focused on the boundary between hardware and intelligent software.  
I design local AI and compute systems with an emphasis on compute limits, heterogeneous hardware, and real-world performance constraints.
        </p>
        <div className="mt-8 flex gap-6 font-mono text-xs uppercase tracking-widest text-lab-amber/80">
          <span>[ Based in Boulder ]</span>
          <span>[ Systems Enthusiast ]</span>
        </div>
      </div>
    </div>
  </Container>
</Section>

      {/* 2. FLAGSHIP PLACEMENT: Featured Project */}
<Section className="bg-lab-amber/[0.02] border-y border-zinc-900/50">
  <Container>
    <div className="flex items-center gap-2 mb-8">
      <div className="h-px w-8 bg-lab-amber"></div>
      <span className="font-mono text-xs uppercase tracking-tighter text-lab-amber">
        Featured_Project
      </span>
    </div>
    
    <div className="group max-w-3xl">
      <h2 className="text-3xl font-bold mb-4 group-hover:text-lab-amber transition-colors">
        BasecampAgent v1: Modular Local AI Architecture
      </h2>
      <p className="text-zinc-400 mb-8 leading-relaxed">
        A fully local agent architecture that dynamically routes tasks between discrete GPU and unified-memory APU compute.
        Balances latency, reasoning depth, and VRAM constraints without reliance on heavy frameworks.
      </p>
      
      {/* Updated to a link pointing to the main project page */}
      <a 
        href="/projects" 
        className="inline-block px-6 py-3 border border-lab-amber text-lab-amber font-mono text-xs uppercase tracking-widest hover:bg-lab-amber hover:text-black transition-all"
      >
        Explore Full Archive →
      </a>
    </div>
  </Container>
</Section>

      {/* 3. CONTENT HIERARCHY: Philosophy & Focus */}
      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xl font-bold mb-6 font-mono uppercase tracking-tight text-white border-l-2 border-lab-amber pl-4">
                Engineering Philosophy
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-4">
                I value systems thinking over surface-level features.  
My work focuses on profiling real workloads, exposing architectural trade-offs, and designing software that remains explicitly aware of the hardware it executes on.
              </p>
              <p className="text-zinc-500 text-sm italic">
                "Design for the hardware constraints of today to build the resilient 
                software of tomorrow."
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6 font-mono uppercase tracking-tight text-white border-l-2 border-zinc-800 pl-4">
                Technical Focus
              </h3>
              <ul className="space-y-4 font-mono text-sm text-zinc-400">
                <li className="flex gap-3">
                  <span className="text-lab-amber">01</span>
                  <span>Heterogeneous Compute & VRAM-Constrained Inference</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-lab-amber">02</span>
                  <span>Local-First Agent Architectures</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-lab-amber">03</span>
                  <span>Hardware–Software Co-Design for AI Systems</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

    </main>
  );
}