// app/api/convocatoria/route.js
import { NextResponse } from 'next/server';
import ConvocatoriaModel from '../../../models/convocatoriaModel';

export async function GET() {
  try {
    const convocatorias = await ConvocatoriaModel.getAll();
    return NextResponse.json(convocatorias);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener convocatorias' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Convocatoria } = await request.json();
    await ConvocatoriaModel.create(Convocatoria);
    return NextResponse.json({ message: 'Convocatoria creada con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear la convocatoria' }, { status: 500 });
  }
}
