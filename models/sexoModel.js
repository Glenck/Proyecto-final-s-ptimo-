// models/sexoModel.js
import pool from '../db/connection';

// Tabla: Sexo (IdSexo INT PK, Sexo VARCHAR)
const SexoModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Sexo');
    return rows;
  },

  getById: async (IdSexo) => {
    const [rows] = await pool.query(
      'SELECT * FROM Sexo WHERE IdSexo = ?',
      [IdSexo]
    );
    return rows[0];
  },

  create: async (Sexo) => {
    const query = 'INSERT INTO Sexo (Sexo) VALUES (?)';
    const [result] = await pool.query(query, [Sexo]);
    return result;
  },

  update: async (IdSexo, Sexo) => {
    const query = 'UPDATE Sexo SET Sexo = ? WHERE IdSexo = ?';
    const [result] = await pool.query(query, [Sexo, IdSexo]);
    return result;
  },

  delete: async (IdSexo) => {
    const query = 'DELETE FROM Sexo WHERE IdSexo = ?';
    const [result] = await pool.query(query, [IdSexo]);
    return result;
  }
};

export default SexoModel;
