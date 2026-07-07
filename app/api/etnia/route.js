// app/api/etnia/route.js
import { NextResponse } from 'next/server';
import EtniaModel from '../../../models/etniaModel';

export async function GET() {
  try {
    const datos = await EtniaModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { GrupoEtnico } = await request.json();
    await EtniaModel.create(GrupoEtnico);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
