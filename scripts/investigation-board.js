function initInvestigationGrid() {
  const gridContainer = document.getElementById('investigationGrid');
  if (!gridContainer) return;

  const SUSPECTS = [
    'Miss Scarlett',
    'Colonel Mustard',
    'Mrs. White',
    'Mr. Green',
    'Mrs. Peacock',
    'Professor Plum',
    'Dr. Black',
    'Lady Lavender',
    'Prince Azure',
    'Mrs. Meadow-Brook'
  ];

  const HOURS = ['Dawn', 'Breakfast', 'Late Morning', 'Lunch', 'Early Afternoon', 'Tea Time', 'Dusk', 'Dinner', 'Night', 'Midnight'];
  const GRID_COLS = 10;
  const STATES = ['clear', 'cross', 'tick'];
  const STATE_SYMBOLS = { clear: '', cross: '✕', tick: '✓' };

  let gridState = JSON.parse(localStorage.getItem('investigationGridState')) || {};

  const table = document.createElement('table');
  table.className = 'investigation-table';

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');

  const cornerHeader = document.createElement('th');
  cornerHeader.className = 'grid-corner-spacer';
  headerRow.appendChild(cornerHeader);

  HOURS.forEach((hour) => {
    const th = document.createElement('th');
    th.className = 'grid-col-header';

    const label = document.createElement('span');
    label.className = 'grid-col-header-label';
    label.textContent = hour;

    th.appendChild(label);
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');

  SUSPECTS.forEach((suspect, rowIndex) => {
    const row = document.createElement('tr');

    const rowHeader = document.createElement('th');
    rowHeader.className = 'grid-row-header';
    rowHeader.textContent = suspect;
    row.appendChild(rowHeader);

    for (let colIndex = 0; colIndex < GRID_COLS; colIndex++) {
      const cellIndex = rowIndex * GRID_COLS + colIndex;
      const cell = document.createElement('td');
      cell.className = 'grid-cell';
      cell.dataset.index = cellIndex;

      const cellInner = document.createElement('div');
      cellInner.className = `grid-cell-inner ${gridState[cellIndex] || 'clear'}`;
      cellInner.textContent = STATE_SYMBOLS[gridState[cellIndex] || 'clear'];
      cell.appendChild(cellInner);

      cell.addEventListener('click', () => {
        const currentState = gridState[cellIndex] || 'clear';
        const currentIndex = STATES.indexOf(currentState);
        const nextState = STATES[(currentIndex + 1) % STATES.length];

        gridState[cellIndex] = nextState;
        localStorage.setItem('investigationGridState', JSON.stringify(gridState));

        cellInner.className = `grid-cell-inner ${nextState}`;
        cellInner.textContent = STATE_SYMBOLS[nextState];
      });

      row.appendChild(cell);
    }

    tbody.appendChild(row);
  });

  table.appendChild(tbody);
  gridContainer.innerHTML = '';
  gridContainer.appendChild(table);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initInvestigationGrid);
} else {
  initInvestigationGrid();
}
