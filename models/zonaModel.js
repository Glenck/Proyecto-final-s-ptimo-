// models/zonaModel.js
import pool from '../db/connection';

// Tabla: Zona (IdZona INT PK, Zona VARCHAR)
const ZonaModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Zona');
    return rows;
  },

  getById: async (IdZona) => {
    const [rows] = await pool.query(
      'SELECT * FROM Zona WHERE IdZona = ?',
      [IdZona]
    );
    return rows[0];
  },

  create: async (Zona) => {
    const query = 'INSERT INTO Zona (Zona) VALUES (?)';
    const [result] = await pool.query(query, [Zona]);
    return result;
  },

  update: async (IdZona, Zona) => {
    const query = 'UPDATE Zona SET Zona = ? WHERE IdZona = ?';
    const [result] = await pool.query(query, [Zona, IdZona]);
    return result;
  },

  delete: async (IdZona) => {
    const query = 'DELETE FROM Zona WHERE IdZona = ?';
    const [result] = await pool.query(query, [IdZona]);
    return result;
  }
};

export default ZonaModel;
