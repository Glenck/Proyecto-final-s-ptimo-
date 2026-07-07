// app/api/programa/[id]/route.js
import { NextResponse } from 'next/server';
import ProgramaModel from '../../../../models/programaModel';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const programa = await ProgramaModel.getById(id);
    if (!programa) {
      return NextResponse.json({ error: 'Programa no encontrado' }, { status: 404 });
    }
    return NextResponse.json(programa);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener el programa' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { Programa } = await request.json();
    await ProgramaModel.update(id, Programa);
    return NextResponse.json({ message: 'Programa actualizado con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al actualizar el programa' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await ProgramaModel.delete(id);
    return NextResponse.json({ message: 'Programa eliminado con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return NextResponse.json(
        { error: 'No se puede eliminar: este programa está en uso en la tabla Main.' },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: 'Error al eliminar el programa' }, { status: 500 });
  }
}
