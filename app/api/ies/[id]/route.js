// app/api/ies/[id]/route.js
import { NextResponse } from 'next/server';
import IesModel from '../../../../models/iesModel';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const institucion = await IesModel.getById(id);
    if (!institucion) {
      return NextResponse.json({ error: 'Institución no encontrada' }, { status: 404 });
    }
    return NextResponse.json(institucion);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener la institución' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { Ies } = await request.json();
    await IesModel.update(id, Ies);
    return NextResponse.json({ message: 'Institución actualizada con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al actualizar la institución' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await IesModel.delete(id);
    return NextResponse.json({ message: 'Institución eliminada con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return NextResponse.json(
        { error: 'No se puede eliminar: esta institución está en uso en la tabla Main.' },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: 'Error al eliminar la institución' }, { status: 500 });
  }
}
