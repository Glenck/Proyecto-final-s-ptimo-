// models/modalidadModel.js
import pool from '../db/connection';

// Tabla: Modalidad (IdModalidad INT PK, Modalidad VARCHAR)
const ModalidadModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Modalidad');
    return rows;
  },

  getById: async (IdModalidad) => {
    const [rows] = await pool.query(
      'SELECT * FROM Modalidad WHERE IdModalidad = ?',
      [IdModalidad]
    );
    return rows[0];
  },

  create: async (Modalidad) => {
    const query = 'INSERT INTO Modalidad (Modalidad) VALUES (?)';
    const [result] = await pool.query(query, [Modalidad]);
    return result;
  },

  update: async (IdModalidad, Modalidad) => {
    const query = 'UPDATE Modalidad SET Modalidad = ? WHERE IdModalidad = ?';
    const [result] = await pool.query(query, [Modalidad, IdModalidad]);
    return result;
  },

  delete: async (IdModalidad) => {
    const query = 'DELETE FROM Modalidad WHERE IdModalidad = ?';
    const [result] = await pool.query(query, [IdModalidad]);
    return result;
  }
};

export default ModalidadModel;
