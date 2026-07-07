// models/percentilModel.js
import pool from '../db/connection';

// Tabla: Percentil (IdPercentil INT PK, Percentil VARCHAR)
const PercentilModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Percentil');
    return rows;
  },

  getById: async (IdPercentil) => {
    const [rows] = await pool.query(
      'SELECT * FROM Percentil WHERE IdPercentil = ?',
      [IdPercentil]
    );
    return rows[0];
  },

  create: async (Percentil) => {
    const query = 'INSERT INTO Percentil (Percentil) VALUES (?)';
    const [result] = await pool.query(query, [Percentil]);
    return result;
  },

  update: async (IdPercentil, Percentil) => {
    const query = 'UPDATE Percentil SET Percentil = ? WHERE IdPercentil = ?';
    const [result] = await pool.query(query, [Percentil, IdPercentil]);
    return result;
  },

  delete: async (IdPercentil) => {
    const query = 'DELETE FROM Percentil WHERE IdPercentil = ?';
    const [result] = await pool.query(query, [IdPercentil]);
    return result;
  }
};

export default PercentilModel;
