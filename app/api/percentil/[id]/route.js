// app/api/percentil/[id]/route.js
import { NextResponse } from 'next/server';
import PercentilModel from '../../../../models/percentilModel';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const registro = await PercentilModel.getById(id);
    if (!registro) {
      return NextResponse.json({ error: 'Registro no encontrado' }, { status: 404 });
    }
    return NextResponse.json(registro);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener el registro' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { Percentil } = await request.json();
    await PercentilModel.update(id, Percentil);
    return NextResponse.json({ message: 'Registro actualizado con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al actualizar el registro' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await PercentilModel.delete(id);
    return NextResponse.json({ message: 'Registro eliminado con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return NextResponse.json(
        { error: 'No se puede eliminar: este registro está en uso en la tabla Main.' },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: 'Error al eliminar el registro' }, { status: 500 });
  }
}
