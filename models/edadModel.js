// models/edadModel.js
import pool from '../db/connection';

// Tabla: Edad (IdEdad INT PK, Edad VARCHAR)
const EdadModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Edad');
    return rows;
  },

  getById: async (IdEdad) => {
    const [rows] = await pool.query(
      'SELECT * FROM Edad WHERE IdEdad = ?',
      [IdEdad]
    );
    return rows[0];
  },

  create: async (Edad) => {
    const query = 'INSERT INTO Edad (Edad) VALUES (?)';
    const [result] = await pool.query(query, [Edad]);
    return result;
  },

  update: async (IdEdad, Edad) => {
    const query = 'UPDATE Edad SET Edad = ? WHERE IdEdad = ?';
    const [result] = await pool.query(query, [Edad, IdEdad]);
    return result;
  },

  delete: async (IdEdad) => {
    const query = 'DELETE FROM Edad WHERE IdEdad = ?';
    const [result] = await pool.query(query, [IdEdad]);
    return result;
  }
};

export default EdadModel;
