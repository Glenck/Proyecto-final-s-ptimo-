// app/api/ies/route.js
import { NextResponse } from 'next/server';
import IesModel from '../../../models/iesModel';

export async function GET() {
  try {
    const ies = await IesModel.getAll();
    return NextResponse.json(ies);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener las instituciones' }, { status: 500 });
  }
}

// Petición POST: Crea una nueva institución. A diferencia de las demás tablas,
// aquí el cliente envía también el IdIes (código de institución, no autoincremental).
export async function POST(request) {
  try {
    const { IdIes, Ies } = await request.json();
    await IesModel.create(IdIes, Ies);
    return NextResponse.json({ message: 'Institución creada con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ error: 'Ya existe una institución con ese código (IdIes).' }, { status: 409 });
    }
    return NextResponse.json({ error: 'Error al crear la institución' }, { status: 500 });
  }
}
