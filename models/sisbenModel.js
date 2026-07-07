// models/sisbenModel.js
import pool from '../db/connection';

// Tabla: Sisben (IdSisben INT PK, GrupoSisben VARCHAR)
const SisbenModel = {
  getAll: async () => {
    const [rows] = await pool.query('SELECT * FROM Sisben');
    return rows;
  },

  getById: async (IdSisben) => {
    const [rows] = await pool.query(
      'SELECT * FROM Sisben WHERE IdSisben = ?',
      [IdSisben]
    );
    return rows[0];
  },

  create: async (GrupoSisben) => {
    const query = 'INSERT INTO Sisben (GrupoSisben) VALUES (?)';
    const [result] = await pool.query(query, [GrupoSisben]);
    return result;
  },

  update: async (IdSisben, GrupoSisben) => {
    const query = 'UPDATE Sisben SET GrupoSisben = ? WHERE IdSisben = ?';
    const [result] = await pool.query(query, [GrupoSisben, IdSisben]);
    return result;
  },

  delete: async (IdSisben) => {
    const query = 'DELETE FROM Sisben WHERE IdSisben = ?';
    const [result] = await pool.query(query, [IdSisben]);
    return result;
  }
};

export default SisbenModel;
