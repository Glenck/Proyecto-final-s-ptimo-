// app/convocatoria/page.jsx
'use client';

import { useState, useEffect } from 'react';
import styles from '../shared.module.css';

// Vista con CRUD completo + búsqueda por ID para la tabla Convocatoria.
export default function ConvocatoriaCrud() {
  const [registros, setRegistros] = useState(null);
  const [valorCampo, setValorCampo] = useState('');
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState(null);

  const [busquedaId, setBusquedaId] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null); // null = sin búsqueda activa

  const fetchDatos = async () => {
    try {
      const res = await fetch('/api/convocatoria');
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
      const res = await fetch(`/api/convocatoria/${busquedaId}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'No se encontró un registro con ese ID');
        setResultadoBusqueda([]);
        return;
      }
      setError(null);
      setResultadoBusqueda([data]);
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
      const res = await fetch(`/api/convocatoria/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al borrar el registro');
        return;
      }
      setError(null);
      limpiarBusqueda();
      fetchDatos();
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  const prepararEdicion = (item) => {
    setValorCampo(item.Convocatoria);
    setEditandoId(item.IdConvocatoria);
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
        ? await fetch(`/api/convocatoria/${editandoId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Convocatoria: valorCampo })
          })
        : await fetch('/api/convocatoria', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ Convocatoria: valorCampo })
          });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al guardar el registro');
        return;
      }
      cancelarEdicion();
      setError(null);
      limpiarBusqueda();
      fetchDatos();
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  const registrosMostrados = resultadoBusqueda !== null ? resultadoBusqueda : registros;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Convocatorias</h1>
        {Array.isArray(registros) && (
          <span className={styles.count}>{registros.length} registros</span>
        )}
      </div>
      <p className={styles.subtitle}>Ciclos de convocatoria bajo los que ingresan los beneficiarios.</p>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.panel}>
        <form onSubmit={guardar} className={styles.form}>
          <input
            className={styles.input}
            type="text"
            placeholder="Convocatoria (Ej. JE1)"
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

      <form onSubmit={buscarPorId} className={styles.searchRow}>
        <input
          className={styles.searchInput}
          type="number"
          placeholder="Buscar por ID"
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
        {registrosMostrados === null ? (
          <div className={styles.emptyState}>Cargando registros...</div>
        ) : registrosMostrados.length === 0 ? (
          <div className={styles.emptyState}>
            {resultadoBusqueda !== null
              ? 'No se encontró ningún registro con ese ID.'
              : 'Aún no hay registros. Usa el formulario de arriba para crear el primero.'}
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Convocatoria</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {registrosMostrados.map((item) => (
                <tr key={item.IdConvocatoria}>
                  <td className={styles.idCell}>CO-{item.IdConvocatoria}</td>
                  <td>{item.Convocatoria}</td>
                  <td className={styles.actionsCell}>
                    <button
                      className={`${styles.iconButton} ${styles.editIcon}`}
                      onClick={() => prepararEdicion(item)}
                    >
                      Editar
                    </button>
                    <button
                      className={`${styles.iconButton} ${styles.deleteIcon}`}
                      onClick={() => borrar(item.IdConvocatoria)}
                    >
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
