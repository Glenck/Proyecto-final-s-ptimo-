// app/api/programa/route.js
import { NextResponse } from 'next/server';
import ProgramaModel from '../../../models/programaModel';

export async function GET() {
  try {
    const programas = await ProgramaModel.getAll();
    return NextResponse.json(programas);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los programas' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Programa } = await request.json();
    await ProgramaModel.create(Programa);
    return NextResponse.json({ message: 'Programa creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el programa' }, { status: 500 });
  }
}
