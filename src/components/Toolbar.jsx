import { ArrowDownAZ, ArrowUpZA, LayoutGrid, List, Search } from 'lucide-react';

export function Toolbar({ query, onQuery, sort, onSort, view, onView, searchRef }) {
  return (
    <div className="toolbar">
      <label className="search">
        <Search size={19} aria-hidden="true" />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Buscar por nombre, teléfono, ciudad…"
          aria-label="Buscar contactos"
        />
        <kbd aria-hidden="true">/</kbd>
      </label>

      <button className="btn btn--ghost" onClick={() => onSort(sort === 'az' ? 'za' : 'az')}>
        {sort === 'az' ? <ArrowDownAZ size={18} /> : <ArrowUpZA size={18} />}
        {sort === 'az' ? 'A–Z' : 'Z–A'}
      </button>

      <div className="segmented" role="group" aria-label="Vista">
        <button aria-pressed={view === 'tarjetas'} onClick={() => onView('tarjetas')} aria-label="Ver como tarjetas">
          <LayoutGrid size={18} />
        </button>
        <button aria-pressed={view === 'lista'} onClick={() => onView('lista')} aria-label="Ver como lista">
          <List size={18} />
        </button>
      </div>
    </div>
  );
}
