'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

// Main es la tabla de hechos (un registro por beneficiario), separada
// visualmente de las tablas maestras que solo alimentan sus selectores.
const PRINCIPAL = { href: '/main', label: 'Main', codigo: 'MN' };

const MODULOS = [
  { href: '/localidades', label: 'Localidades', codigo: 'LO' },
  { href: '/convocatoria', label: 'Convocatoria', codigo: 'CO' },
  { href: '/percentil', label: 'Percentil', codigo: 'PE' },
  { href: '/modalidad', label: 'Modalidad', codigo: 'MO' },
  { href: '/sector', label: 'Sector', codigo: 'SC' },
  { href: '/zona', label: 'Zona', codigo: 'ZN' },
  { href: '/etnia', label: 'Etnia', codigo: 'ET' },
  { href: '/sisben', label: 'Sisbén', codigo: 'SB' },
  { href: '/edad', label: 'Edad', codigo: 'ED' },
  { href: '/sexo', label: 'Sexo', codigo: 'SX' },
  { href: '/ies', label: 'Instituciones', codigo: 'IE' },
  { href: '/programa', label: 'Programas', codigo: 'PG' },
];

function ItemNav({ modulo, activo }) {
  return (
    <Link
      href={modulo.href}
      className={`${styles.navItem} ${activo ? styles.navItemActive : ''}`}
    >
      <span className={styles.badge}>{modulo.codigo}</span>
      <span>{modulo.label}</span>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/" className={styles.brand}>
        <span className={styles.brandTitle}>Beneficiarios</span>
        <span className={styles.brandSubtitle}>Panel de gestión · SENA</span>
      </Link>

      <nav className={styles.nav}>
        <ItemNav modulo={PRINCIPAL} activo={pathname === PRINCIPAL.href} />
      </nav>

      <div className={styles.navGroupLabel}>Tablas maestras</div>
      <nav className={styles.nav}>
        {MODULOS.map((modulo) => (
          <ItemNav key={modulo.href} modulo={modulo} activo={pathname === modulo.href} />
        ))}
      </nav>
    </aside>
  );
}
