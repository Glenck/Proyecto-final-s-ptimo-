// app/main/page.jsx
'use client';

import { useState, useEffect } from 'react';
import styles from '../shared.module.css';

// Metadatos de cada llave foránea: qué endpoint trae sus opciones,
// y qué campos usar como valor/etiqueta de cada <option>.
const CAMPOS_FK = [
  { key: 'IdConvocatoria', label: 'Convocatoria', endpoint: 'convocatoria', optId: 'IdConvocatoria', optLabel: 'Convocatoria' },
  { key: 'IdLocalidad', label: 'Localidad', endpoint: 'localidades', optId: 'IdLocalidad', optLabel: 'Localidad' },
  { key: 'IdIes', label: 'Institución (IES)', endpoint: 'ies', optId: 'IdIes', optLabel: 'Ies' },
  { key: 'IdPrograma', label: 'Programa', endpoint: 'programa', optId: 'IdPrograma', optLabel: 'Programa' },
  { key: 'IdModalidad', label: 'Modalidad', endpoint: 'modalidad', optId: 'IdModalidad', optLabel: 'Modalidad' },
  { key: 'IdSector', label: 'Sector', endpoint: 'sector', optId: 'IdSector', optLabel: 'Sector' },
  { key: 'IdZona', label: 'Zona', endpoint: 'zona', optId: 'IdZona', optLabel: 'Zona' },
  { key: 'IdPercentil', label: 'Percentil', endpoint: 'percentil', optId: 'IdPercentil', optLabel: 'Percentil' },
  { key: 'IdSexo', label: 'Sexo', endpoint: 'sexo', optId: 'IdSexo', optLabel: 'Sexo' },
  { key: 'IdEdad', label: 'Edad', endpoint: 'edad', optId: 'IdEdad', optLabel: 'Edad' },
  { key: 'IdEtnia', label: 'Etnia', endpoint: 'etnia', optId: 'IdEtnia', optLabel: 'GrupoEtnico' },
  { key: 'IdSisben', label: 'Sisbén', endpoint: 'sisben', optId: 'IdSisben', optLabel: 'GrupoSisben' },
];

const FORM_VACIO = CAMPOS_FK.reduce((acc, campo) => ({ ...acc, [campo.key]: '' }), {});

export default function MainCrud() {
  const [registros, setRegistros] = useState(null);
  const [opciones, setOpciones] = useState(null); // { convocatoria: [...], localidades: [...], ... }
  const [formulario, setFormulario] = useState(FORM_VACIO);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError] = useState(null);

  const [busquedaId, setBusquedaId] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);

  // Trae las 12 listas de opciones (para los selectores) y los registros de Main
  const fetchTodo = async () => {
    try {
      const endpoints = [...new Set(CAMPOS_FK.map((c) => c.endpoint))];
      const [listasFK, resMain] = await Promise.all([
        Promise.all(endpoints.map((ep) => fetch(`/api/${ep}`).then((r) => r.json()))),
        fetch('/api/main').then((r) => r.json())
      ]);

      const mapaOpciones = {};
      endpoints.forEach((ep, i) => { mapaOpciones[ep] = listasFK[i]; });
      setOpciones(mapaOpciones);

      if (Array.isArray(resMain)) {
        setRegistros(resMain);
      } else {
        setError(resMain.error || 'Error al cargar los registros de Main');
      }
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  const buscarPorId = async (e) => {
    e.preventDefault();
    if (!busquedaId) return;
    try {
      const res = await fetch(`/api/main/${busquedaId}`);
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
      const res = await fetch(`/api/main/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al borrar el registro');
        return;
      }
      setError(null);
      if (resultadoBusqueda) limpiarBusqueda();
      fetchTodo();
    } catch {
      setError('No se pudo conectar con el servidor');
    }
  };

  const prepararEdicion = (item) => {
    const nuevoFormulario = {};
    CAMPOS_FK.forEach((campo) => { nuevoFormulario[campo.key] = item[campo.key]; });
    setFormulario(nuevoFormulario);
    setEditandoId(item.IdMain);
    setError(null);
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormulario(FORM_VACIO);
  };

  const cambiarCampo = (key, value) => {
    setFormulario((prev) => ({ ...prev, [key]: value }));
  };

  const guardar = async (e) => {
    e.preventDefault();
    const faltante = CAMPOS_FK.find((campo) => !formulario[campo.key]);
    if (faltante) {
      setError(`Selecciona un valor para "${faltante.label}"`);
      return;
    }
    try {
      const res = editandoId
        ? await fetch(`/api/main/${editandoId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formulario)
          })
        : await fetch('/api/main', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formulario)
          });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Error al guardar el registro');
        return;
      }
      cancelarEdicion();
      setError(null);
      if (resultadoBusqueda) limpiarBusqueda();
      fetchTodo();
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
        <h1 className={styles.title}>Main</h1>
        {Array.isArray(registros) && resultadoBusqueda === null && (
          <span className={styles.count}>{registros.length} registros</span>
        )}
      </div>
      <p className={styles.subtitle}>
        Tabla de hechos: un registro por beneficiario, enlazado a las 12 tablas maestras.
      </p>

      {error && <div className={styles.errorBanner}>{error}</div>}

      <div className={styles.panel}>
        {opciones === null ? (
          <p>Cargando opciones del formulario...</p>
        ) : (
          <form onSubmit={guardar}>
            <div className={styles.formGrid}>
              {CAMPOS_FK.map((campo) => (
                <div className={styles.field} key={campo.key}>
                  <label className={styles.fieldLabel}>{campo.label}</label>
                  <select
                    className={styles.select}
                    value={formulario[campo.key]}
                    onChange={(e) => cambiarCampo(campo.key, e.target.value)}
                    required
                  >
                    <option value="">Selecciona...</option>
                    {(opciones[campo.endpoint] || []).map((opt) => (
                      <option key={opt[campo.optId]} value={opt[campo.optId]}>
                        {opt[campo.optLabel]}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <div className={styles.formActions}>
              <button type="submit" className={styles.button}>
                {editandoId ? 'Guardar cambios' : 'Crear registro'}
              </button>
              {editandoId && (
                <button type="button" className={styles.buttonGhost} onClick={cancelarEdicion}>
                  Cancelar
                </button>
              )}
            </div>
          </form>
        )}
      </div>

      <form onSubmit={buscarPorId} className={styles.searchBar}>
        <span className={styles.searchLabel}>Buscar por ID</span>
        <input
          className={styles.searchInput}
          type="number"
          placeholder="MN-#"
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

      <div className={styles.wideTableWrap}>
        {registros === null ? (
          <div className={styles.emptyState}>Cargando registros...</div>
        ) : resultadoBusqueda === undefined ? (
          <div className={styles.emptyState}>
            No se encontró ningún registro con ID MN-{busquedaId}.
          </div>
        ) : filasAMostrar.length === 0 ? (
          <div className={styles.emptyState}>
            Aún no hay registros. Usa el formulario de arriba para crear el primero.
          </div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Localidad</th>
                <th>Convocatoria</th>
                <th>IES</th>
                <th>Programa</th>
                <th>Modalidad</th>
                <th>Sector</th>
                <th>Zona</th>
                <th>Percentil</th>
                <th>Sexo</th>
                <th>Edad</th>
                <th>Etnia</th>
                <th>Sisbén</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filasAMostrar.map((item) => (
                <tr key={item.IdMain}>
                  <td className={styles.idCell}>MN-{item.IdMain}</td>
                  <td>{item.Localidad}</td>
                  <td>{item.Convocatoria}</td>
                  <td>{item.Ies}</td>
                  <td>{item.Programa}</td>
                  <td>{item.Modalidad}</td>
                  <td>{item.Sector}</td>
                  <td>{item.Zona}</td>
                  <td>{item.Percentil}</td>
                  <td>{item.Sexo}</td>
                  <td>{item.Edad}</td>
                  <td>{item.GrupoEtnico}</td>
                  <td>{item.GrupoSisben}</td>
                  <td className={styles.actionsCell}>
                    <button
                      className={`${styles.iconButton} ${styles.editIcon}`}
                      onClick={() => prepararEdicion(item)}
                    >
                      Editar
                    </button>
                    <button
                      className={`${styles.iconButton} ${styles.deleteIcon}`}
                      onClick={() => borrar(item.IdMain)}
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
