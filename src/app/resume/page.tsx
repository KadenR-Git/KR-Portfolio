import { Container, Section } from '@/components/ui/Layout';

export default function ResumePage() {
  return (
    <main className="pb-20">
      <Section>
        <Container>
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h1 className="text-6xl font-bold tracking-tighter mb-4">
                Curriculum <span className="text-lab-amber">Vitae</span>
              </h1>
              <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">
                System Version // 2026.02
              </p>
            </div>
            
            <a 
              href="Kaden_Ritzer_Resume_2-25.pdf" 
              download
              className="bg-lab-amber text-black px-8 py-4 font-bold uppercase text-xs tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(69,169,231,0.3)]"
            >
              Download PDF Version
            </a>
          </div>

          <div className="grid md:grid-cols-[1fr_300px] gap-12">
            {/* LEFT COLUMN: Main Content */}
            <div className="space-y-16">
              
              {/* Education */}
              <section>
                <h2 className="text-lab-amber font-mono text-xs uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2">Education</h2>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-2xl font-bold text-white">University of Colorado Boulder</h3>
                      <span className="text-zinc-500 font-mono text-sm">2025 — Present</span>
                    </div>
                    <p className="text-zinc-400">B.S. in Electrical and Computer Engineering</p>
                    <p className="text-zinc-500 text-sm">GPA: 3.65</p>
                  </div>
                  <div className="opacity-100">
                    <div className="flex justify-between items-baseline">
                      <h3 className="text-xl font-bold">Boulder High School</h3>
                      <span className="text-zinc-500 font-mono text-sm">Graduated May 2025</span>
                    </div>
                    <p className="text-zinc-500 text-sm">GPA: 3.8</p>
                  </div>
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="text-lab-amber font-mono text-xs uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2">Experience</h2>
                <div className="space-y-10">
                  {/* Current Technical Work */}
                  <div className="relative pl-8 border-l border-lab-amber/30">
                    <div className="absolute w-2 h-2 bg-lab-amber rounded-full -left-[4.5px] top-2" />
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-bold text-white">Independent Research</h3>
                      <span className="text-zinc-500 font-mono text-sm">Present</span>
                    </div>
                    <p className="text-lab-amber/80 font-mono text-xs uppercase mb-3">Local AI & Systems Architecture</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Developing BasecampAgent, a modular framework for local LLM orchestration. Focusing on VRAM-efficient multi-agent systems and heterogeneous compute utilization on local hardware.
                    </p>
                  </div>
          
                  {/* Bolder Interactive */}
                  <div className="relative pl-8 border-l border-zinc-800">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-bold text-white">Bolder Interactive</h3>
                      <span className="text-zinc-500 font-mono text-sm">Summer 2024</span>
                    </div>
                    <p className="text-zinc-500 font-mono text-xs uppercase mb-3">Development Intern</p>
                    <ul className="text-zinc-400 text-sm space-y-2 list-disc list-inside">
                      <li>Engineered software solutions using C# within a professional development environment.</li>
                      <li>Collaborated on 3D modeling and animation pipelines for game development.</li>
                    </ul>
                  </div>

                  {/* Nigh Inc */}
                  <div className="relative pl-8 border-l border-zinc-800">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-bold text-white">Nigh, Inc.</h3>
                      <span className="text-zinc-500 font-mono text-sm">Summer 2025</span>
                    </div>
                    <p className="text-zinc-500 font-mono text-xs uppercase mb-3">Technical Intern</p>
                    <ul className="text-zinc-400 text-sm space-y-2 list-disc list-inside">
                      <li>Contributed to full-stack app development in a fast-paced startup environment.</li>
                      <li>Utilized SQL and Python to qualify and analyze large data sets.</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Leadership */}
              <section>
                <h2 className="text-lab-amber font-mono text-xs uppercase tracking-widest mb-6 border-b border-zinc-900 pb-2">Leadership</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-bold text-white">Cybersecurity Club</h3>
                    <p className="text-zinc-500 text-xs font-mono uppercase mb-2">Co-Founder & VP</p>
                    <p className="text-zinc-400 text-sm">Led competitive teams in social engineering and programming competitions.</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">DECA Nationals</h3>
                    <p className="text-zinc-500 text-xs font-mono uppercase mb-2">Chapter Officer</p>
                    <p className="text-zinc-400 text-sm">Organized and led club meetings focused on cybersecurity and social engineering awareness.</p>
                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT COLUMN: Sidebar */}
            <div className="space-y-12">
              {/* Technical Stack */}
              <section className="bg-zinc-950/50 p-6 border border-zinc-900">
                <h2 className="text-lab-amber font-mono text-xs uppercase tracking-widest mb-6">
                  Technical Stack
                </h2>

                <div className="space-y-6">
                  <div>
                    <p className="text-zinc-500 text-xs uppercase mb-2">Domains</p>
                    <ul className="space-y-1 font-mono text-sm text-zinc-200">
                      <li>→ Heterogeneous Compute</li>
                      <li>→ Local AI & Agentic Systems</li>
                      <li>→ Edge Hardware</li>
                      <li>→ Memory Architecture</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-zinc-500 text-xs uppercase mb-2">Languages</p>
                    <ul className="space-y-1 font-mono text-sm text-zinc-200">
                      <li>→ Python (ML, AI tooling)</li>
                      <li>→ C / C++</li>
                      <li>→ C#</li>
                      <li>→ TypeScript / JavaScript</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-zinc-500 text-xs uppercase mb-2">Environment</p>
                    <ul className="space-y-1 font-mono text-sm text-zinc-200">
                      <li>→ Linux (Arch, Ubuntu)</li>
                      <li>→ VSCode, Helix Editor, Codex</li>
                      <li>→ vLLM, llama.cpp, Ollama</li>
                      <li>→ Docker, Podman</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Interests */}
              <section className="bg-zinc-950/50 p-6 border border-zinc-900">
                <h2 className="text-lab-amber font-mono text-xs uppercase tracking-widest mb-6">
                  Interests
                </h2>
                <ul className="text-zinc-300 text-sm space-y-3 leading-relaxed font-mono">
                  <li>→ Local AI inference and heterogeneous compute systems</li>
                  <li>→ Hardware-aware optimization and efficient architectures</li>
                  <li>→ Embedded and edge systems design</li>
                  <li>→ Cybersecurity, technical leadership, and education</li>
                  <li>→ Interactive game tooling and 3D asset pipelines</li>
                </ul>
              </section>
            </div>
          </div>

          {/*  
          <section className="mt-20 bg-zinc-950/50 p-8 border border-zinc-900">
            <h2 className="text-lab-amber font-mono text-xs uppercase tracking-widest mb-6">
              The Mission
            </h2>
            <p className="text-zinc-300 text-sm leading-relaxed max-w-3xl">
              I aim to contribute to projects that expand what is possible on consumer-grade hardware.
              My interests span from low-level optimization and memory-aware system design to high-level
              orchestration of local AI agents. Ultimately, I want to build tools that give users private,
              powerful, and fully local compute — systems that remain performant not by ignoring hardware
              limits, but by designing around them.
            </p>
          </section>
*/}
        </Container>
      </Section>
    </main>
  );
}
