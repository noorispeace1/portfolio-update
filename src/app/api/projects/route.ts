import { NextRequest, NextResponse } from 'next/server';
import { projectsData } from '@/data/projectsData';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category')?.trim() || '';
  const search = searchParams.get('search')?.trim().toLowerCase() || '';
  const source = searchParams.get('source')?.trim().toLowerCase() || '';

  const filtered = projectsData.filter((project) => {
    const matchesCategory =
      !category || category === 'All' || project.category.toLowerCase() === category.toLowerCase();

    const matchesSource =
      !source ||
      (source === 'vercel' && Boolean(project.link)) ||
      (source === 'github' && !project.link);

    const matchesSearch =
      !search ||
      project.title.toLowerCase().includes(search) ||
      project.desc.toLowerCase().includes(search) ||
      project.tags.some((t) => t.toLowerCase().includes(search));

    return matchesCategory && matchesSource && matchesSearch;
  });

  return NextResponse.json({
    success: true,
    total: filtered.length,
    vercelLiveCount: filtered.filter((p) => Boolean(p.link)).length,
    githubOnlyCount: filtered.filter((p) => !p.link).length,
    projects: filtered,
  });
}
