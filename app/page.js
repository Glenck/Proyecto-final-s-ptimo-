import Link from "next/link";
import styles from "./page.module.css";

const MODULOS = [
  { href: "/localidades", label: "Localidades", codigo: "LO", desc: "Localidades de Bogotá" },
  { href: "/convocatoria", label: "Convocatoria", codigo: "CO", desc: "Ciclos de convocatoria (JE/JU)" },
  { href: "/percentil", label: "Percentil", codigo: "PE", desc: "Rangos de percentil socioeconómico" },
  { href: "/modalidad", label: "Modalidad", codigo: "MO", desc: "Modalidad de estudio" },
  { href: "/sector", label: "Sector", codigo: "SC", desc: "Sector oficial / no oficial" },
  { href: "/zona", label: "Zona", codigo: "ZN", desc: "Zona urbana / rural" },
  { href: "/etnia", label: "Etnia", codigo: "ET", desc: "Grupos étnicos" },
  { href: "/sisben", label: "Sisbén", codigo: "SB", desc: "Grupos del Sisbén" },
  { href: "/edad", label: "Edad", codigo: "ED", desc: "Rangos de edad" },
  { href: "/sexo", label: "Sexo", codigo: "SX", desc: "Registros de sexo" },
  { href: "/ies", label: "Instituciones", codigo: "IE", desc: "Instituciones de educación superior" },
  { href: "/programa", label: "Programas", codigo: "PG", desc: "Programas académicos" },
];

// Punto de entrada de la ruta "/". Dashboard de bienvenida con acceso
// directo a Main (tabla de hechos) y a las 10 tablas maestras.
export default function Page() {
  return (
    <div className={styles.page}>
      <p className={styles.eyebrow}>Base de datos · Beneficiarios de educación superior</p>
      <h1 className={styles.title}>Panel de gestión</h1>
      <p className={styles.lead}>
        Administra el registro de beneficiarios y las tablas maestras que lo alimentan.
        Cada módulo permite consultar (incluida búsqueda por ID), crear, actualizar y eliminar registros.
      </p>

      <Link href="/main" className={styles.mainCard}>
        <span className={styles.mainCardBadge}>MN</span>
        <span className={styles.mainCardBody}>
          <span className={styles.mainCardLabel}>Main</span>
          <span className={styles.mainCardDesc}>
            Tabla de hechos — un registro por beneficiario, enlazado a las 12 tablas maestras.
          </span>
        </span>
      </Link>

      <h2 className={styles.sectionTitle}>Tablas maestras</h2>
      <div className={styles.grid}>
        {MODULOS.map((modulo) => (
          <Link key={modulo.href} href={modulo.href} className={styles.card}>
            <span className={styles.cardBadge}>{modulo.codigo}</span>
            <span className={styles.cardLabel}>{modulo.label}</span>
            <span className={styles.cardDesc}>{modulo.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
