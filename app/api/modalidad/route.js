// app/api/modalidad/route.js
import { NextResponse } from 'next/server';
import ModalidadModel from '../../../models/modalidadModel';

export async function GET() {
  try {
    const datos = await ModalidadModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Modalidad } = await request.json();
    await ModalidadModel.create(Modalidad);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
