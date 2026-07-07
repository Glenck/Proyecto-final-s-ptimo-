// app/api/localidades/[id]/route.js
import { NextResponse } from 'next/server';
import LocalidadModel from '../../../../models/localidadModel';

// Petición GET: Devuelve una localidad por su Id (READ ONE)
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const localidad = await LocalidadModel.getById(id);
    if (!localidad) {
      return NextResponse.json({ error: 'Localidad no encontrada' }, { status: 404 });
    }
    return NextResponse.json(localidad);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener la localidad' }, { status: 500 });
  }
}

// Petición PUT: Actualiza una localidad existente (UPDATE)
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { Localidad } = await request.json();
    await LocalidadModel.update(id, Localidad);
    return NextResponse.json({ message: 'Localidad actualizada con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al actualizar la localidad' }, { status: 500 });
  }
}

// Petición DELETE: Elimina una localidad (DELETE)
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await LocalidadModel.delete(id);
    return NextResponse.json({ message: 'Localidad eliminada con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    // Error típico cuando la localidad está en uso por la tabla Main (FK)
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return NextResponse.json(
        { error: 'No se puede eliminar: esta localidad está en uso en la tabla Main.' },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: 'Error al eliminar la localidad' }, { status: 500 });
  }
}
