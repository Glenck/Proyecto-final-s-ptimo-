// app/api/localidades/route.js
import { NextResponse } from 'next/server';
import LocalidadModel from '../../../models/localidadModel';

// Petición GET: Devuelve todas las localidades (READ)
export async function GET() {
  try {
    const localidades = await LocalidadModel.getAll(); // Pide datos al modelo
    return NextResponse.json(localidades); // Se los envía a la Vista en JSON
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener localidades' }, { status: 500 });
  }
}

// Petición POST: Crea una nueva localidad (CREATE)
export async function POST(request) {
  try {
    // Extraemos los datos enviados por la Vista
    const { Localidad } = await request.json();
    await LocalidadModel.create(Localidad);
    return NextResponse.json({ message: 'Localidad creada con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear localidad' }, { status: 500 });
  }
}
