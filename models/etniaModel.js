// models/etniaModel.js
import pool from '../db/connection';

// Tabla: Etnia (IdEtnia INT PK, GrupoEtnico VARCHAR)
const EtniaModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Etnia');
    return rows;
  },

  getById: async (IdEtnia) => {
    const [rows] = await pool.query(
      'SELECT * FROM Etnia WHERE IdEtnia = ?',
      [IdEtnia]
    );
    return rows[0];
  },

  create: async (GrupoEtnico) => {
    const query = 'INSERT INTO Etnia (GrupoEtnico) VALUES (?)';
    const [result] = await pool.query(query, [GrupoEtnico]);
    return result;
  },

  update: async (IdEtnia, GrupoEtnico) => {
    const query = 'UPDATE Etnia SET GrupoEtnico = ? WHERE IdEtnia = ?';
    const [result] = await pool.query(query, [GrupoEtnico, IdEtnia]);
    return result;
  },

  delete: async (IdEtnia) => {
    const query = 'DELETE FROM Etnia WHERE IdEtnia = ?';
    const [result] = await pool.query(query, [IdEtnia]);
    return result;
  }
};

export default EtniaModel;
