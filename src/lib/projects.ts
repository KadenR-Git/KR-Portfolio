import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'src/content/projects');

export interface ProjectEntry {
  slug: string;
  title: string;
  date: string;
  summary: string;
  content: string;
  type: 'experience' | 'project';
  company?: string; // Optional for experiences
  role?: string;    // Optional for experiences
  tags: string[];
  details?: string[]; // Bullet points for experiences
  isLongForm?: boolean;
}

export function getAllProjects(): ProjectEntry[] {
  // Create directory if it doesn't exist to prevent build crash
  if (!fs.existsSync(projectsDirectory)) {
    fs.mkdirSync(projectsDirectory, { recursive: true });
    return [];
  }

  const fileNames = fs.readdirSync(projectsDirectory);
  
  const allProjectsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(projectsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    
    const { data, content } = matter(fileContents);

    return {
      slug,
      content,
      title: data.title || 'Untitled',
      date: data.date || '',
      summary: data.summary || '',
      type: data.type || 'project',
      company: data.company,
      role: data.role,
      tags: data.tags || [],
      details: data.details || [],
      isLongForm: data.isLongForm || false,
    };
  });

  // Sort by date (newest first)
  return allProjectsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}