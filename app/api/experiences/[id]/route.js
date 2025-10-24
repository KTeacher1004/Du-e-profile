import { NextResponse } from 'next/server';
import { updateExperience, deleteExperience } from '../../../../lib/data';

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const updatedExperience = updateExperience(id, body);
    
    if (!updatedExperience) {
      return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
    }
    
    return NextResponse.json(updatedExperience);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update experience' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const deletedExperience = deleteExperience(id);
    
    if (!deletedExperience) {
      return NextResponse.json({ error: 'Experience not found' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Experience deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete experience' }, { status: 500 });
  }
}

