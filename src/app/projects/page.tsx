import { Container, Section } from '@/components/ui/Layout';
import { getAllProjects } from '@/lib/projects';

export default function ProjectsPage() {
  const allProjects = getAllProjects();
  
  const experiences = allProjects.filter(p => p.type === 'experience');
  const technical = allProjects.filter(p => p.type === 'project');

  return (
    <main className="pb-20">
      <Section>
        <Container>
          <h1 className="text-6xl font-bold mb-24 tracking-tighter">Work & <span className="text-lab-amber">Research</span></h1>

          <div className="space-y-32">
            
            {/* 01 // PROFESSIONAL EXPERIENCE */}
            <section>
              <div className="flex items-baseline gap-4 mb-12 border-b border-zinc-900 pb-4">
                <span className="text-lab-amber font-mono text-2xl font-bold">01</span>
                <h2 className="text-2xl font-mono uppercase tracking-[0.4em] text-zinc-500">Professional Experience</h2>
              </div>

              <div className="grid gap-6">
                {experiences.map((exp) => (
                  <details key={exp.slug} className="group border border-zinc-900 bg-zinc-950/50 hover:border-lab-amber/30 transition-all">
                    <summary className="flex flex-col p-8 cursor-pointer list-none">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="space-y-1">
                          <h3 className="text-2xl font-bold group-hover:text-lab-amber transition-colors">{exp.title}</h3>
                          <p className="text-lab-amber/80 font-mono text-xs uppercase tracking-widest">{exp.company} — {exp.date}</p>
                        </div>
                      </div>
                      
                      {/* Consistent Tag Placement: Bottom Left */}
                      <div className="flex flex-wrap gap-2 mt-6">
                        {exp.tags.map(tag => (
                          <span key={tag} className="inline-flex items-center justify-center text-[10px] font-mono bg-zinc-900/50 text-zinc-500 px-3 py-1 uppercase border border-zinc-800 group-hover:border-lab-amber/20 group-hover:text-lab-amber/70 transition-colors h-6">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </summary>
                    <div className="px-8 pb-8 text-zinc-400 border-t border-zinc-900/50 pt-8">
                      <p className="mb-6 leading-relaxed text-lg italic text-zinc-300">{exp.summary}</p>
                      <ul className="grid md:grid-cols-2 gap-4">
                        {exp.details?.map((detail, j) => (
                          <li key={j} className="flex gap-3 text-sm text-zinc-500">
                            <span className="text-lab-amber">→</span> {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* 02 // TECHNICAL PROJECTS */}
            <section>
              <div className="flex items-baseline gap-4 mb-12 border-b border-zinc-900 pb-4">
                <span className="text-lab-amber font-mono text-2xl font-bold">02</span>
                <h2 className="text-2xl font-mono uppercase tracking-[0.4em] text-zinc-500">Technical Projects</h2>
              </div>

              <div className="grid gap-8">
                {technical.map((project) => (
                  <details key={project.slug} className="group border border-zinc-900 bg-zinc-950/50 hover:border-lab-amber/30 transition-all">
                    <summary className="flex flex-col p-10 cursor-pointer list-none">
                      <div className="max-w-2xl space-y-3">
                        <h3 className="text-3xl font-bold group-hover:text-lab-amber transition-colors leading-none">{project.title}</h3>
                        <p className="text-zinc-500 text-lg leading-relaxed">{project.summary}</p>
                      </div>

                      {/* Consistent Tag Placement: Bottom Left */}
                      <div className="flex flex-wrap gap-2 mt-8">
                        {project.tags.map(tag => (
                          <span key={tag} className="inline-flex items-center justify-center text-[10px] font-mono bg-zinc-900/50 text-zinc-500 px-3 py-1 uppercase border border-zinc-800 group-hover:border-lab-amber/20 group-hover:text-lab-amber/70 transition-colors h-6">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </summary>
                    <div className="px-10 pb-10 border-t border-zinc-900/50 pt-8">
                      <div className="prose prose-invert max-w-none text-zinc-400 mb-8 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                        {project.content}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>

          </div>
        </Container>
      </Section>
    </main>
  );
}