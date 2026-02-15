import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const notesDirectory = path.join(process.cwd(), 'src/content/notes');

export interface LabNote {
  slug: string;
  title: string;
  date: string;
  summary: string;
  content: string;
}

export function getAllNotes(): LabNote[] {
  // Check if directory exists to avoid build errors
  if (!fs.existsSync(notesDirectory)) return [];

  const fileNames = fs.readdirSync(notesDirectory);
  
  const allNotesData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(notesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    
    // Use gray-matter to parse the metadata section
    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      title: data.title || 'Untitled Note',
      date: data.date || '2026-01-01',
      summary: data.summary || '',
    };
  });

  // Sort notes by date (newest first)
  return allNotesData.sort((a, b) => (a.date < b.date ? 1 : -1));
}