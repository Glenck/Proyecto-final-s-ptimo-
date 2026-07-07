// models/localidadModel.js
import pool from '../db/connection'; // Importamos nuestra conexión a Railway

// Esquema real de la tabla (según script SQL):
//   Localidad (IdLocalidad INT AUTO_INCREMENT PK, Localidad VARCHAR(30) NOT NULL)
// Nota: IdLocalidad es referenciado como FK desde la tabla "Main".

const LocalidadModel = {
  // 1. LEER (READ): Obtener todas las localidades
  getAll: async () => {
    // Ejecutamos la consulta SQL
    const [rows] = await pool.query('SELECT * FROM Localidad');
    return rows; // Retornamos los datos
  },

  // 2. LEER UNA (READ ONE): Obtener una localidad por su Id
  getById: async (IdLocalidad) => {
    const [rows] = await pool.query(
      'SELECT * FROM Localidad WHERE IdLocalidad = ?',
      [IdLocalidad]
    );
    return rows[0]; // undefined si no existe
  },

  // 3. CREAR (CREATE): Insertar una nueva localidad
  create: async (Localidad) => {
    const query = 'INSERT INTO Localidad (Localidad) VALUES (?)';
    // El signo de interrogación (?) es una medida de seguridad contra inyecciones SQL
    const [result] = await pool.query(query, [Localidad]);
    return result;
  },

  // 4. ACTUALIZAR (UPDATE): Modificar una localidad existente
  update: async (IdLocalidad, Localidad) => {
    // Usamos los signos de interrogación (?) por seguridad contra inyecciones SQL
    const query = 'UPDATE Localidad SET Localidad = ? WHERE IdLocalidad = ?';
    const [result] = await pool.query(query, [Localidad, IdLocalidad]);
    return result;
  },

  // 5. BORRAR (DELETE): Eliminar una localidad
  delete: async (IdLocalidad) => {
    const query = 'DELETE FROM Localidad WHERE IdLocalidad = ?';
    // Si el IdLocalidad está en uso en la tabla "Main", MySQL lanzará
    // el error ER_ROW_IS_REFERENCED_2 (restricción de llave foránea).
    const [result] = await pool.query(query, [IdLocalidad]);
    return result;
  }
};

export default LocalidadModel;
