// app/api/main/route.js
import { NextResponse } from 'next/server';
import MainModel from '../../../models/mainModel';

// Petición GET: Devuelve todos los registros de hechos, con nombres legibles (JOIN)
export async function GET() {
  try {
    const registros = await MainModel.getAll();
    return NextResponse.json(registros);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los registros' }, { status: 500 });
  }
}

// Petición POST: Crea un nuevo registro de hechos (recibe las 12 llaves foráneas)
export async function POST(request) {
  try {
    const datos = await request.json();
    await MainModel.create(datos);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
