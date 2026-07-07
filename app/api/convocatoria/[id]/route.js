// app/api/convocatoria/[id]/route.js
import { NextResponse } from 'next/server';
import ConvocatoriaModel from '../../../../models/convocatoriaModel';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const convocatoria = await ConvocatoriaModel.getById(id);
    if (!convocatoria) {
      return NextResponse.json({ error: 'Convocatoria no encontrada' }, { status: 404 });
    }
    return NextResponse.json(convocatoria);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener la convocatoria' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { Convocatoria } = await request.json();
    await ConvocatoriaModel.update(id, Convocatoria);
    return NextResponse.json({ message: 'Convocatoria actualizada con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al actualizar la convocatoria' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await ConvocatoriaModel.delete(id);
    return NextResponse.json({ message: 'Convocatoria eliminada con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return NextResponse.json(
        { error: 'No se puede eliminar: está en uso en la tabla Main.' },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: 'Error al eliminar la convocatoria' }, { status: 500 });
  }
}
