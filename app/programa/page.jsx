// app/programa/page.jsx
'use client';

import { useState, useEffect } from 'react';
import styles from '../shared.module.css';

// Vista con CRUD completo + búsqueda por ID para la tabla Programa.
export default function ProgramaCrud() {
  const [registros, setRegistros] = useState(null);
  const [valorCampo, setValorCampo] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState(null);

  const [busquedaId, setBusquedaId] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);

  const fetchDatos = async () => {
    try {
      const res = await fetch('/api/programa');
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al cargar los datos');
        return;
      }
      setRegistros(data);
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  useEffect(() => {
    fetchDatos();
  }, []);

  const buscarPorId = async (e) => {
    e.preventDefault();
    if (!busquedaId) return;
    try {
      const res = await fetch(`/api/programa/${busquedaId}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No se encontró ningún registro con ese ID');
        setResultadoBusqueda(undefined);
        return;
      }
      setError(null);
      setResultadoBusqueda(data);
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  const limpiarBusqueda = () => {
    setBusquedaId('');
    setResultadoBusqueda(null);
    setError(null);
  };

  const borrar = async (id) => {
    try {
      const res = await fetch(`/api/programa/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al borrar el registro');
        return;
      }
      setError(null);
      if (resultadoBusqueda) limpiarBusqueda();
      fetchDatos();
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  const prepararEdicion = (item) => {
    setValorCampo(item.Programa);
    setEditandoId(item.IdPrograma);
    setError(null);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setValorCampo('');
  };

  const guardar = async (e) => {
    e.preventDefault();
    try {
      const res = editandoId
        ? await fetch(`/api/programa/${editandoId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Programa: valorCampo })
          })
        : await fetch('/api/programa', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Programa: valorCampo })
          });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al guardar el registro');
        return;
      }
      cancelarEdicion();
      setError(null);
      if (resultadoBusqueda) limpiarBusqueda();
      fetchDatos();
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  const filasAMostrar = resultadoBusqueda === null
    ? registros
    : resultadoBusqueda === undefined
      ? []
      : [resultadoBusqueda];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Programas</h1>
        {Array.isArray(registros) && resultadoBusqueda === null && (
          <span className={styles.count}>{registros.length} registros</span>
        )}
      </div>
      <p className={styles.subtitle}>Programas académicos asociados a cada institución.</p>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.panel}>
        <form onSubmit={guardar} className={styles.form}>
          <input
            className={styles.input}
            type="text"
            placeholder="Programa (Ej. INGENIERÍA DE SISTEMAS)"
            value={valorCampo}
            onChange={(e) => setValorCampo(e.target.value)}
            required
          />
          <button type="submit" className={styles.button}>
            {editandoId ? 'Guardar cambios' : 'Crear registro'}
          </button>
          {editandoId && (
            <button type="button" className={styles.buttonGhost} onClick={cancelarEdicion}>
              Cancelar
            </button>
          )}
        </form>
      </div>

      <form onSubmit={buscarPorId} className={styles.searchBar}>
        <span className={styles.searchLabel}>Buscar por ID</span>
        <input
          className={styles.searchInput}
          type="number"
          placeholder="PG-#"
          value={busquedaId}
          onChange={(e) => setBusquedaId(e.target.value)}
        />
        <button type="submit" className={styles.buttonGhost}>Buscar</button>
        {resultadoBusqueda !== null && (
          <button type="button" className={styles.buttonGhost} onClick={limpiarBusqueda}>
            Ver todos
          </button>
        )}
      </form>

      <div className={styles.tableWrap}>
        {registros === null ? (
          <div className={styles.emptyState}>Cargando registros...</div>
        ) : resultadoBusqueda === undefined ? (
          <div className={styles.emptyState}>No se encontró ningún registro con ID PG-{busquedaId}.</div>
        ) : filasAMostrar.length === 0 ? (
          <div className={styles.emptyState}>
            Aún no hay registros. Usa el formulario de arriba para crear el primero.
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Programa</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filasAMostrar.map((item) => (
                <tr key={item.IdPrograma}>
                  <td className={styles.idCell}>PG-{item.IdPrograma}</td>
                  <td>{item.Programa}</td>
                  <td className={styles.actionsCell}>
                    <button className={`${styles.iconButton} ${styles.editIcon}`} onClick={() => prepararEdicion(item)}>
                      Editar
                    </button>
                    <button className={`${styles.iconButton} ${styles.deleteIcon}`} onClick={() => borrar(item.IdPrograma)}>
                      Borrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
