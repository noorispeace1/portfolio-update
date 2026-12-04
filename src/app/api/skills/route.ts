import { NextRequest, NextResponse } from 'next/server';
import { skillCategories, skillsData } from '@/data/skillsData';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get('category')?.trim() || '';

  const filtered =
    !category || category === 'All Technologies'
      ? skillsData
      : skillsData.filter((s) => s.category.toLowerCase() === category.toLowerCase());

  return NextResponse.json({
    success: true,
    total: filtered.length,
    categories: skillCategories,
    skills: filtered.map(({ name, category: cat, color }) => ({
      name,
      category: cat,
      color,
    })),
  });
}
