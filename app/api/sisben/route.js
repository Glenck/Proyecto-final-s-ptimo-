// app/api/sisben/route.js
import { NextResponse } from 'next/server';
import SisbenModel from '../../../models/sisbenModel';

export async function GET() {
  try {
    const datos = await SisbenModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { GrupoSisben } = await request.json();
    await SisbenModel.create(GrupoSisben);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
