// models/sectorModel.js
import pool from '../db/connection';

// Tabla: Sector (IdSector INT PK, Sector VARCHAR)
const SectorModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Sector');
    return rows;
  },

  getById: async (IdSector) => {
    const [rows] = await pool.query(
      'SELECT * FROM Sector WHERE IdSector = ?',
      [IdSector]
    );
    return rows[0];
  },

  create: async (Sector) => {
    const query = 'INSERT INTO Sector (Sector) VALUES (?)';
    const [result] = await pool.query(query, [Sector]);
    return result;
  },

  update: async (IdSector, Sector) => {
    const query = 'UPDATE Sector SET Sector = ? WHERE IdSector = ?';
    const [result] = await pool.query(query, [Sector, IdSector]);
    return result;
  },

  delete: async (IdSector) => {
    const query = 'DELETE FROM Sector WHERE IdSector = ?';
    const [result] = await pool.query(query, [IdSector]);
    return result;
  }
};

export default SectorModel;
