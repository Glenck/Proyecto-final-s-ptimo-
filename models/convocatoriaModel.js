// models/convocatoriaModel.js
import pool from '../db/connection';

// Tabla: Convocatoria (IdConvocatoria INT PK, Convocatoria VARCHAR)
const ConvocatoriaModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Convocatoria');
    return rows;
  },

  getById: async (IdConvocatoria) => {
    const [rows] = await pool.query(
      'SELECT * FROM Convocatoria WHERE IdConvocatoria = ?',
      [IdConvocatoria]
    );
    return rows[0];
  },

  create: async (Convocatoria) => {
    const query = 'INSERT INTO Convocatoria (Convocatoria) VALUES (?)';
    const [result] = await pool.query(query, [Convocatoria]);
    return result;
  },

  update: async (IdConvocatoria, Convocatoria) => {
    const query = 'UPDATE Convocatoria SET Convocatoria = ? WHERE IdConvocatoria = ?';
    const [result] = await pool.query(query, [Convocatoria, IdConvocatoria]);
    return result;
  },

  delete: async (IdConvocatoria) => {
    const query = 'DELETE FROM Convocatoria WHERE IdConvocatoria = ?';
    const [result] = await pool.query(query, [IdConvocatoria]);
    return result;
  }
};

export default ConvocatoriaModel;
