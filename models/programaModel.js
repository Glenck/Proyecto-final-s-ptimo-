// models/programaModel.js
import pool from '../db/connection';

// Tabla: Programa (IdPrograma INT PK AUTO_INCREMENT, Programa VARCHAR)
const ProgramaModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Programa ORDER BY Programa');
    return rows;
  },

  getById: async (IdPrograma) => {
    const [rows] = await pool.query('SELECT * FROM Programa WHERE IdPrograma = ?', [IdPrograma]);
    return rows[0];
  },

  create: async (Programa) => {
    const query = 'INSERT INTO Programa (Programa) VALUES (?)';
    const [result] = await pool.query(query, [Programa]);
    return result;
  },

  update: async (IdPrograma, Programa) => {
    const query = 'UPDATE Programa SET Programa = ? WHERE IdPrograma = ?';
    const [result] = await pool.query(query, [Programa, IdPrograma]);
    return result;
  },

  delete: async (IdPrograma) => {
    const query = 'DELETE FROM Programa WHERE IdPrograma = ?';
    const [result] = await pool.query(query, [IdPrograma]);
    return result;
  }
};

export default ProgramaModel;
