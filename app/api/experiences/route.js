import { NextResponse } from 'next/server';
import { getExperiences, addExperience } from '../../../lib/data';

export async function GET() {
  try {
    const experiences = getExperiences();
    return NextResponse.json(experiences);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch experiences' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const newExperience = addExperience(body);
    return NextResponse.json(newExperience, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create experience' }, { status: 500 });
  }
}

