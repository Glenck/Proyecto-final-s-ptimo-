// models/mainModel.js
import pool from '../db/connection';

// Tabla: Main (tabla de hechos, une 12 tablas maestras mediante llaves foráneas)
// Usamos JOIN para traer el nombre legible de cada tabla relacionada,
// en vez de solo los IDs crudos.
const SELECT_CON_JOINS = `
  SELECT
    m.IdMain,
    m.IdConvocatoria, c.Convocatoria,
    m.IdLocalidad,    l.Localidad,
    m.IdIes,          i.Ies,
    m.IdPrograma,     p.Programa,
    m.IdModalidad,    mo.Modalidad,
    m.IdSector,       s.Sector,
    m.IdZona,         z.Zona,
    m.IdPercentil,    pc.Percentil,
    m.IdSexo,         sx.Sexo,
    m.IdEdad,         e.Edad,
    m.IdEtnia,        et.GrupoEtnico,
    m.IdSisben,       sb.GrupoSisben
  FROM Main m
  JOIN Convocatoria c ON m.IdConvocatoria = c.IdConvocatoria
  JOIN Localidad l    ON m.IdLocalidad = l.IdLocalidad
  JOIN Ies i          ON m.IdIes = i.IdIes
  JOIN Programa p     ON m.IdPrograma = p.IdPrograma
  JOIN Modalidad mo   ON m.IdModalidad = mo.IdModalidad
  JOIN Sector s       ON m.IdSector = s.IdSector
  JOIN Zona z         ON m.IdZona = z.IdZona
  JOIN Percentil pc   ON m.IdPercentil = pc.IdPercentil
  JOIN Sexo sx        ON m.IdSexo = sx.IdSexo
  JOIN Edad e         ON m.IdEdad = e.IdEdad
  JOIN Etnia et       ON m.IdEtnia = et.IdEtnia
  JOIN Sisben sb      ON m.IdSisben = sb.IdSisben
`;

const CAMPOS_FK = [
  'IdConvocatoria', 'IdLocalidad', 'IdIes', 'IdPrograma', 'IdModalidad',
  'IdSector', 'IdZona', 'IdPercentil', 'IdSexo', 'IdEdad', 'IdEtnia', 'IdSisben'
];

const MainModel = {
  // 1. LEER (READ): Todos los registros, con nombres legibles vía JOIN
  getAll: async () => {
    const [rows] = await pool.query(`${SELECT_CON_JOINS} ORDER BY m.IdMain DESC`);
    return rows;
  },

  // 2. LEER UNO (READ ONE): Un registro por su IdMain
  getById: async (IdMain) => {
    const [rows] = await pool.query(
      `${SELECT_CON_JOINS} WHERE m.IdMain = ?`,
      [IdMain]
    );
    return rows[0];
  },

  // 3. CREAR (CREATE): Recibe un objeto con las 12 llaves foráneas
  create: async (datos) => {
    const valores = CAMPOS_FK.map((campo) => datos[campo]);
    const query = `INSERT INTO Main (${CAMPOS_FK.join(', ')}) VALUES (${CAMPOS_FK.map(() => '?').join(', ')})`;
    const [result] = await pool.query(query, valores);
    return result;
  },

  // 4. ACTUALIZAR (UPDATE): Actualiza las 12 llaves foráneas de un registro existente
  update: async (IdMain, datos) => {
    const asignaciones = CAMPOS_FK.map((campo) => `${campo} = ?`).join(', ');
    const valores = CAMPOS_FK.map((campo) => datos[campo]);
    const query = `UPDATE Main SET ${asignaciones} WHERE IdMain = ?`;
    const [result] = await pool.query(query, [...valores, IdMain]);
    return result;
  },

  // 5. BORRAR (DELETE): Elimina un registro de hechos
  delete: async (IdMain) => {
    const query = 'DELETE FROM Main WHERE IdMain = ?';
    const [result] = await pool.query(query, [IdMain]);
    return result;
  }
};

export default MainModel;
