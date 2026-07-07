// app/api/sector/route.js
import { NextResponse } from 'next/server';
import SectorModel from '../../../models/sectorModel';

export async function GET() {
  try {
    const datos = await SectorModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Sector } = await request.json();
    await SectorModel.create(Sector);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
