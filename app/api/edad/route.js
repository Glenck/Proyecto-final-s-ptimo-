// app/api/edad/route.js
import { NextResponse } from 'next/server';
import EdadModel from '../../../models/edadModel';

export async function GET() {
  try {
    const datos = await EdadModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Edad } = await request.json();
    await EdadModel.create(Edad);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
