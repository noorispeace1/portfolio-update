import { NextResponse } from 'next/server';
import { projectsData } from '@/data/projectsData';
import { skillsData } from '@/data/skillsData';

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    counts: {
      projects: projectsData.length,
      vercelLiveProjects: projectsData.filter((p) => Boolean(p.link)).length,
      skills: skillsData.length,
    },
  });
}
