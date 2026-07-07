// models/iesModel.js
import pool from '../db/connection';

// Tabla: Ies (IdIes INT PK MANUAL — no autoincremental, se asigna un código real
// de institución, ej. 1101, 1701, etc. — Ies VARCHAR)
const IesModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Ies ORDER BY Ies');
    return rows;
  },

  getById: async (IdIes) => {
    const [rows] = await pool.query('SELECT * FROM Ies WHERE IdIes = ?', [IdIes]);
    return rows[0];
  },

  // A diferencia de las demás tablas, aquí el Id lo asigna quien crea el registro
  create: async (IdIes, Ies) => {
    const query = 'INSERT INTO Ies (IdIes, Ies) VALUES (?, ?)';
    const [result] = await pool.query(query, [IdIes, Ies]);
    return result;
  },

  update: async (IdIes, Ies) => {
    const query = 'UPDATE Ies SET Ies = ? WHERE IdIes = ?';
    const [result] = await pool.query(query, [Ies, IdIes]);
    return result;
  },

  delete: async (IdIes) => {
    const query = 'DELETE FROM Ies WHERE IdIes = ?';
    const [result] = await pool.query(query, [IdIes]);
    return result;
  }
};

export default IesModel;
