import { Container, Section } from '@/components/ui/Layout';
import { getAllNotes } from '@/lib/notes';

export default function LabNotesPage() {
  const notes = getAllNotes();
  
  // Handle empty state
  if (notes.length === 0) {
    return (
      <Section><Container><p className="text-zinc-500 font-mono">No lab notes found in src/content/notes/</p></Container></Section>
    );
  }

  const [latestNote, ...previousNotes] = notes;

  return (
    <main className="font-sans">
      <Section>
        <Container>
          
          {/* FEATURED NOTE */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-lab-amber text-black font-mono text-[10px] px-2 py-0.5 font-bold uppercase">Latest Entry</span>
              <span className="text-zinc-600 font-mono text-xs tracking-widest">{latestNote.date}</span>
            </div>
            <h1 className="text-4xl font-bold mb-8 text-white">{latestNote.title}</h1>
            <div className="prose prose-invert max-w-none text-zinc-400 leading-relaxed border-l border-zinc-900 pl-8 whitespace-pre-wrap">
              {latestNote.content}
            </div>
          </div>

          <hr className="border-zinc-900 mb-16" />

          {/* ACCORDION ARCHIVE */}
          <div className="space-y-4">
            <h3 className="font-mono text-xs text-lab-amber uppercase tracking-[0.3em] mb-8">Archive // Previous Logs</h3>
            
            {previousNotes.map((note) => (
              <details key={note.slug} className="group border border-zinc-900 bg-zinc-900/10 hover:border-lab-amber/30 transition-all">
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-mono text-sm uppercase tracking-widest text-zinc-300 group-open:text-lab-amber group-open:bg-zinc-900/50">
                  <div className="flex items-center gap-6">
                    <span className="text-[10px] text-zinc-600">{note.date}</span>
                    <span className="font-bold">{note.title}</span>
                  </div>
                  <div className="text-zinc-600 group-open:rotate-180 transition-transform duration-300">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 4L6 8L10 4" /></svg>
                  </div>
                </summary>
                <div className="p-8 border-t border-zinc-900 text-zinc-400 leading-relaxed text-sm bg-lab-black/40 whitespace-pre-wrap">
                  <p className="mb-6 italic text-zinc-500 border-b border-zinc-900 pb-4">{note.summary}</p>
                  {note.content}
                </div>
              </details>
            ))}
          </div>

        </Container>
      </Section>
    </main>
  );
}