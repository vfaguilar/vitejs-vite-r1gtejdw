import React, { useState } from 'react';
import { Search } from 'lucide-react';

// Datos extraídos de tu Excel
const data = [
  {
    Nivel: 'Intermedio',
    Acción: 'Apoyar la gestión comercial del área Rent a Car.',
    Logro: 'Cumplimiento de metas comerciales.',
    ResultadoClave: 'Sostenibilidad financiera',
    Indicador: 'Flujo de Caja (Cash Flow)',
  },
  {
    Nivel: 'Intermedio',
    Acción: 'Gestionar cotizaciones, contratos y documentación.',
    Logro: 'Procesos comerciales eficientes.',
    ResultadoClave: 'Garantizar márgenes adecuados',
    Indicador: 'Margen Bruto Total por Unidad (PPU)',
  },
  // ... agrega el resto de tus 116 filas aquí
];

export default function App() {
  const [filter, setFilter] = useState('');

  const filteredData = data.filter((item) =>
    item.Acción.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Gestión Estratégica</h1>

      <div
        style={{
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <Search size={20} />
        <input
          type="text"
          placeholder="Buscar acción..."
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: '8px', width: '300px' }}
        />
      </div>

      <table
        border={1}
        cellPadding={10}
        style={{ width: '100%', borderCollapse: 'collapse' }}
      >
        <thead>
          <tr style={{ background: '#f4f4f4' }}>
            <th>Nivel</th>
            <th>Acción</th>
            <th>Logro</th>
            <th>Resultado Clave</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((row, index) => (
            <tr key={index}>
              <td>{row.Nivel}</td>
              <td>{row.Acción}</td>
              <td>{row.Logro}</td>
              <td>{row.ResultadoClave}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
