import { Container, Section } from '@/components/ui/Layout';

export default function About() {
  return (
    <main className="font-sans">
      <Section>
        <Container>
          {/* Section 1: Narrative Header */}
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white tracking-tight">
              Bridging the gap between <span className="text-lab-amber">silicon and software</span>.
            </h1>
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
              <p>
                I am an Electrical and Computer Engineering student working at the intersection of high-performance hardware and intelligent software systems. 
                My work is grounded in a simple belief: software is only as resilient as the hardware it runs on.
              </p>
              <p>
                Currently, I explore the limits of local AI orchestration — designing systems that dynamically coordinate heterogeneous compute resources, 
                manage unified memory pressure, 
                and operate entirely on-device without relying on cloud infrastructure.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Section 2: Technical Toolkit (Grid) */}
      <Section className="bg-zinc-900/30 border-y border-zinc-900/50">
        <Container>
          <div className="grid md:grid-cols-3 gap-12">
            
            {/* Column 1: Domains */}
            <div>
              <h3 className="text-lab-amber font-mono text-xs uppercase tracking-[0.3em] mb-6">01 // Domains</h3>
              <ul className="space-y-3 text-zinc-300 font-mono text-sm">
                <li>→ Heterogeneous Compute</li>
                <li>→ Local AI & Agentic Systems</li>
                <li>→ Embedded Systems & Edge Hardware</li>
                <li>→ Memory Architecture </li>
              </ul>
            </div>

            {/* Column 2: Languages */}
            <div>
              <h3 className="text-lab-amber font-mono text-xs uppercase tracking-[0.3em] mb-6">02 // Languages</h3>
              <ul className="space-y-3 text-zinc-300 font-mono text-sm">
                <li>→ Python (ML, AI tooling)</li>
                <li>→ C / C++</li>
                <li>→ C#</li>
                <li>→ TypeScript / JS</li>
              </ul>
            </div>

            {/* Column 3: Tools */}
            <div>
              <h3 className="text-lab-amber font-mono text-xs uppercase tracking-[0.3em] mb-6">03 // Environment</h3>
              <ul className="space-y-3 text-zinc-300 font-mono text-sm">
                <li>→ Linux (Fedora, Ubuntu, Arch)</li>
                <li>→ VSCode, Helix Editor, Codex</li>
                <li>→ VLLM, Llama.cpp, Ollama</li>
                <li>→ Containers (Docker / Podman)</li>
              </ul>
            </div>

          </div>
        </Container>
      </Section>

      {/* Section 3: Professional Intent */}
      <Section>
        <Container>
          <div className="border border-zinc-800 p-8 md:p-12 bg-lab-black relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-zinc-800 tracking-widest uppercase">
              Intent_File_v2.0
            </div>
            <h2 className="text-2xl font-bold mb-6 text-white uppercase tracking-tight">The Mission</h2>
            <p className="text-zinc-400 leading-relaxed max-w-2xl">
              I aim to contribute to projects that expand what is possible on consumer-grade hardware. My interests span from low-level optimization and memory-aware system design to high-level orchestration of local AI agents.

              Ultimately, I want to build tools that give users private, powerful, and fully local compute — systems that remain performant not by ignoring hardware limits, but by designing around them.
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}