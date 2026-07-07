// app/api/percentil/route.js
import { NextResponse } from 'next/server';
import PercentilModel from '../../../models/percentilModel';

export async function GET() {
  try {
    const datos = await PercentilModel.getAll();
    return NextResponse.json(datos);
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al obtener los datos' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { Percentil } = await request.json();
    await PercentilModel.create(Percentil);
    return NextResponse.json({ message: 'Registro creado con éxito' }, { status: 201 });
  } catch (error) {
    console.error('ERROR REAL:', error);
    return NextResponse.json({ error: 'Error al crear el registro' }, { status: 500 });
  }
}
