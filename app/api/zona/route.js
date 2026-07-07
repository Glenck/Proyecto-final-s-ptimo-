// app/api/zona/route.js
import { NextResponse } from 'next/server';
import ZonaModel from '../../../models/zonaModel';

export async function GET() {
  try {
    const datos = await ZonaModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Zona } = await request.json();
    await ZonaModel.create(Zona);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
