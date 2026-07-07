// app/ies/page.jsx
'use client';

import { useState, useEffect } from 'react';
import styles from '../shared.module.css';

// Vista con CRUD completo + búsqueda por ID para la tabla Ies.
// Diferencia con las demás tablas: IdIes es un código MANUAL (no autoincremental),
// así que al crear se pide también el código de la institución.
export default function IesCrud() {
  const [registros, setRegistros] = useState(null);
  const [idIesForm, setIdIesForm] = useState('');
  const [nombreForm, setNombreForm] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState(null);

  const [busquedaId, setBusquedaId] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);

  const fetchDatos = async () => {
    try {
      const res = await fetch('/api/ies');
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al cargar las instituciones');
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
      const res = await fetch(`/api/ies/${busquedaId}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No se encontró ninguna institución con ese ID');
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
      const res = await fetch(`/api/ies/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al borrar la institución');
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
    setIdIesForm(item.IdIes);
    setNombreForm(item.Ies);
    setEditandoId(item.IdIes);
    setError(null);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setIdIesForm('');
    setNombreForm('');
  };

  const guardar = async (e) => {
    e.preventDefault();
    try {
      const res = editandoId
        ? await fetch(`/api/ies/${editandoId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Ies: nombreForm })
          })
        : await fetch('/api/ies', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ IdIes: idIesForm, Ies: nombreForm })
          });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al guardar la institución');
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
        <h1 className={styles.title}>Instituciones (IES)</h1>
        {Array.isArray(registros) && resultadoBusqueda === null && (
          <span className={styles.count}>{registros.length} registros</span>
        )}
      </div>
      <p className={styles.subtitle}>
        Instituciones de educación superior. El código (ID) es el código real de la
        institución y se asigna manualmente al crear.
      </p>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.panel}>
        <form onSubmit={guardar} className={styles.form}>
          {!editandoId && (
            <input
              className={styles.input}
              style={{ maxWidth: 120 }}
              type="number"
              placeholder="Código (Ej. 1101)"
              value={idIesForm}
              onChange={(e) => setIdIesForm(e.target.value)}
              required
            />
          )}
          <input
            className={styles.input}
            type="text"
            placeholder="Nombre de la institución"
            value={nombreForm}
            onChange={(e) => setNombreForm(e.target.value)}
            required
          />
          <button type="submit" className={styles.button}>
            {editandoId ? 'Guardar cambios' : 'Crear institución'}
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
          placeholder="Código IES"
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
          <div className={styles.emptyState}>No se encontró ninguna institución con ID {busquedaId}.</div>
        ) : filasAMostrar.length === 0 ? (
          <div className={styles.emptyState}>
            Aún no hay registros. Usa el formulario de arriba para crear el primero.
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Código</th>
                <th>Institución</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filasAMostrar.map((item) => (
                <tr key={item.IdIes}>
                  <td className={styles.idCell}>{item.IdIes}</td>
                  <td>{item.Ies}</td>
                  <td className={styles.actionsCell}>
                    <button className={`${styles.iconButton} ${styles.editIcon}`} onClick={() => prepararEdicion(item)}>
                      Editar
                    </button>
                    <button className={`${styles.iconButton} ${styles.deleteIcon}`} onClick={() => borrar(item.IdIes)}>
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
