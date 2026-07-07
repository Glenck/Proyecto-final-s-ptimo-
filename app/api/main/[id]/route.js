// app/api/main/[id]/route.js
import { NextResponse } from 'next/server';
import MainModel from '../../../../models/mainModel';

// Petición GET: Devuelve un registro de hechos por su IdMain (con JOIN)
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const registro = await MainModel.getById(id);
    if (!registro) {
      return NextResponse.json({ error: 'Registro no encontrado' }, { status: 404 });
    }
    return NextResponse.json(registro);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener el registro' }, { status: 500 });
  }
}

// Petición PUT: Actualiza las 12 llaves foráneas de un registro existente
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const datos = await request.json();
    await MainModel.update(id, datos);
    return NextResponse.json({ message: 'Registro actualizado con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al actualizar el registro' }, { status: 500 });
  }
}

// Petición DELETE: Elimina un registro de hechos
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    await MainModel.delete(id);
    return NextResponse.json({ message: 'Registro eliminado con éxito' });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al eliminar el registro' }, { status: 500 });
  }
}
