import { FlaskConical, RotateCcw } from 'lucide-react';

const MODES = [
  ['normal', 'Normal'],
  ['lenta', 'Red lenta'],
  ['vacia', 'Sin datos'],
  ['error', 'Error'],
];

// Panel para provocar cada estado durante la sustentación.
export function Simulator({ simulation, onChange, onReset }) {
  return (
    <details className="simulator">
      <summary>
        <FlaskConical size={17} /> Simulador de servidor
      </summary>
      <fieldset>
        <legend>Escenario al cargar</legend>
        {MODES.map(([value, label]) => (
          <label key={value}>
            <input type="radio" name="sim" checked={simulation.mode === value} onChange={() => onChange({ mode: value })} />
            {label}
          </label>
        ))}
      </fieldset>
      <label>
        <input type="checkbox" checked={simulation.failWrites} onChange={(event) => onChange({ failWrites: event.target.checked })} />
        Fallar al guardar
      </label>
      <button className="simulator__reset" onClick={onReset}>
        <RotateCcw size={15} /> Restaurar datos de ejemplo
      </button>
    </details>
  );
}
