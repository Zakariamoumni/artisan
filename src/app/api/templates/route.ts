import { NextResponse } from 'next/server';
// import { prisma } from '@/lib/prisma';

const mockTemplates = [
  { id: 1, name: 'عقد إيجار', description: 'عقد إيجار شقة سكنية', price: 150, slug: 'rental-contract' },
  { id: 2, name: 'سيرة ذاتية', description: 'نموذج سيرة ذاتية احترافي', price: 75, slug: 'cv-template' },
  { id: 3, name: 'نموذج Excel', description: 'نموذج ميزانية شركة', price: 250, slug: 'excel-budget' },
];

export async function GET() {
  // const templates = await prisma.template.findMany();
  return NextResponse.json(mockTemplates);
}

export async function POST(request: Request) {
  const data = await request.json();
  // const newTemplate = await prisma.template.create({ data });
  return NextResponse.json(data, { status: 201 });
}
