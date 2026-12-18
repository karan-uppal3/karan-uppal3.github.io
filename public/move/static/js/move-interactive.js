// ==================== MTEB RESULTS TABLE ====================

const RESULTS_DATA = {
  "4L": {
    headers: ["Vocab", "Method", "Ret. (15)", "Rerank. (4)", "CLF (6)", "PairCLF (3)", "STS (8)", "Clst. (11)", "Avg."],
    rows: [
      { cells: ["30k", "Naive", "41.46", "50.66", "57.51", "77.87", "71.49", "36.60", "55.93"], highlight: false },
      { cells: ["200k", "Naive", "40.58", "50.46", "57.15", "76.34", "69.96", "39.16", "55.61"], highlight: false },
      { cells: ["200k", "Pool", "40.77", "50.45", "57.06", "78.47", "72.50", "37.47", "56.12"], highlight: false },
      { cells: ["200k", "OE", "41.73", "50.44", "57.62", "78.39", "71.67", "35.53", "56.06"], highlight: false },
      { cells: ["200k", "SCONE", "42.16", "50.63", "57.58", "78.36", "72.36", "36.89", "56.33"], highlight: false },
      { cells: ["200k", "MoVE (ours)", "42.33", "51.01", "57.53", "78.49", "72.72", "38.04", "56.68"], highlight: true },
      { cells: ["500k", "Naive", "38.61", "50.25", "56.42", "75.22", "67.78", "39.60", "54.65"], highlight: false },
      { cells: ["500k", "Pool", "41.39", "50.38", "57.03", "78.73", "72.70", "37.04", "56.21"], highlight: false },
      { cells: ["500k", "OE", "41.76", "50.75", "57.12", "78.92", "72.72", "36.86", "56.35"], highlight: false },
      { cells: ["500k", "SCONE", "41.82", "51.32", "58.01", "78.64", "73.74", "38.22", "56.96"], highlight: false },
      { cells: ["500k", "MoVE (ours)", "43.00", "51.23", "58.23", "78.91", "73.40", "38.60", "57.23"], highlight: true },
    ]
  },
  "12L": {
    headers: ["Vocab", "Method", "Ret. (15)", "Rerank. (4)", "CLF (6)", "PairCLF (3)", "STS (8)", "Clst. (11)", "Avg."],
    rows: [
      { cells: ["30k", "Naive", "42.20", "51.06", "59.65", "79.40", "74.46", "36.44", "57.20"], highlight: false },
      { cells: ["200k", "Naive", "40.45", "50.88", "58.67", "77.44", "72.16", "39.13", "56.46"], highlight: false },
      { cells: ["200k", "Pool", "42.07", "50.84", "59.85", "79.72", "74.33", "36.43", "57.21"], highlight: false },
      { cells: ["200k", "OE", "42.05", "51.51", "59.36", "79.14", "75.22", "38.23", "57.61"], highlight: false },
      { cells: ["200k", "SCONE", "42.69", "51.19", "59.65", "79.69", "75.11", "38.48", "57.80"], highlight: false },
      { cells: ["200k", "MoVE (ours)", "42.77", "51.57", "61.77", "80.58", "75.92", "38.36", "58.50"], highlight: true },
      { cells: ["500k", "Naive", "39.46", "50.89", "57.74", "76.12", "70.17", "39.93", "55.72"], highlight: false },
      { cells: ["500k", "Pool", "42.74", "51.19", "60.26", "79.99", "75.31", "37.39", "57.81"], highlight: false },
      { cells: ["500k", "OE", "42.52", "51.56", "59.68", "79.78", "75.75", "38.44", "57.96"], highlight: false },
      { cells: ["500k", "SCONE", "43.34", "51.44", "60.51", "80.24", "76.11", "38.82", "58.41"], highlight: false },
      { cells: ["500k", "MoVE (ours)", "43.88", "51.76", "61.81", "80.70", "76.37", "39.12", "58.94"], highlight: true },
    ]
  }
};

let currentSortCol = -1;
let currentSortDir = 1; // 1 = asc, -1 = desc

function renderResultsTable(model) {
  const data = RESULTS_DATA[model];
  const container = document.getElementById('results-table-container');
  if (!container) return;

  const table = document.createElement('table');
  table.className = 'results-table';

  // Header
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  data.headers.forEach((h, i) => {
    const th = document.createElement('th');
    th.textContent = h;
    th.style.cursor = 'pointer';
    th.setAttribute('data-col', i);
    if (i === currentSortCol) {
      th.textContent += currentSortDir === 1 ? ' ▲' : ' ▼';
    }
    th.addEventListener('click', () => {
      if (currentSortCol === i) {
        currentSortDir *= -1;
      } else {
        currentSortCol = i;
        currentSortDir = -1; // default descending for numbers
      }
      renderResultsTable(model);
    });
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Sort rows if needed
  let rows = [...data.rows];
  if (currentSortCol >= 0) {
    rows.sort((a, b) => {
      const va = parseFloat(a.cells[currentSortCol]) || a.cells[currentSortCol];
      const vb = parseFloat(b.cells[currentSortCol]) || b.cells[currentSortCol];
      if (typeof va === 'number' && typeof vb === 'number') {
        return (va - vb) * currentSortDir;
      }
      return String(va).localeCompare(String(vb)) * currentSortDir;
    });
  }

  // Find best values per column (skip first two text columns)
  const bestVals = [];
  for (let c = 2; c < data.headers.length; c++) {
    let best = -Infinity;
    rows.forEach(r => {
      const v = parseFloat(r.cells[c]);
      if (!isNaN(v) && v > best) best = v;
    });
    bestVals.push(best);
  }

  // Body
  const tbody = document.createElement('tbody');
  rows.forEach(row => {
    const tr = document.createElement('tr');
    if (row.highlight) tr.classList.add('row-highlight');
    row.cells.forEach((cell, i) => {
      const td = document.createElement('td');
      td.textContent = cell;
      // Bold best values
      if (i >= 2) {
        const v = parseFloat(cell);
        if (!isNaN(v) && v === bestVals[i - 2]) {
          td.classList.add('best-value');
        }
      }
      // Method column styling
      if (i === 1 && cell.includes('MoVE')) {
        td.classList.add('move-method');
      }
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);

  container.innerHTML = '';
  container.appendChild(table);
}

// ==================== VOCAB VS DATA INTERACTIVE CHART ====================

const VOCAB_DATA = {
  datasetSizes: ['1M', '2M', '5M', '10M', '30M'],
  vocabs: [
    { name: '1k', color: '#4e79a7', values: [30.2, 32.3, 36.2, 39.0, 42.2] },
    { name: '5k', color: '#f28e2b', values: [34.1, 36.1, 37.9, 39.2, 43.5] },
    { name: '30k', color: '#59a14f', values: [32.5, 36.1, 37.8, 39.3, 44.7] },
    { name: '100k', color: '#b07aa1', values: [29.4, 33.3, 35.9, 37.0, 43.6] },
  ]
};

function renderVocabChart() {
  const container = document.getElementById('vocab-chart-container');
  if (!container) return;

  const width = container.clientWidth;
  const height = 380;
  const margin = { top: 35, right: 20, bottom: 55, left: 60 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const svg = d3.select('#vocab-chart-svg');
  svg.selectAll('*').remove();
  svg.attr('viewBox', `0 0 ${width} ${height}`).attr('width', width).attr('height', height);

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

  const x0 = d3.scaleBand().domain(VOCAB_DATA.datasetSizes).range([0, chartW]).padding(0.25);
  const x1 = d3.scaleBand().domain(VOCAB_DATA.vocabs.map(v => v.name)).range([0, x0.bandwidth()]).padding(0.08);
  const y = d3.scaleLinear().domain([27, 48]).range([chartH, 0]);

  // Gridlines
  g.selectAll('.grid-line')
    .data(y.ticks(7)).enter().append('line')
    .attr('x1', 0).attr('x2', chartW)
    .attr('y1', d => y(d)).attr('y2', d => y(d))
    .attr('stroke', '#e2e8f0').attr('stroke-dasharray', '2,2');

  // Axes
  g.append('g').attr('transform', `translate(0,${chartH})`)
    .call(d3.axisBottom(x0).tickSize(0).tickPadding(10))
    .selectAll('text').style('font-size', '12px').style('font-family', 'Inter, sans-serif').style('font-weight', '500');
  g.append('g').call(d3.axisLeft(y).ticks(7))
    .selectAll('text').style('font-size', '11px').style('font-family', 'Inter, sans-serif');

  // Axis labels
  svg.append('text')
    .attr('x', margin.left + chartW / 2).attr('y', height - 6)
    .attr('text-anchor', 'middle').attr('font-size', '12px').attr('fill', '#64748b')
    .attr('font-family', 'Inter, sans-serif').text('Dataset Sizes (Sentence Pairs)');
  svg.append('text')
    .attr('transform', 'rotate(-90)').attr('x', -(margin.top + chartH / 2)).attr('y', 16)
    .attr('text-anchor', 'middle').attr('font-size', '12px').attr('fill', '#64748b')
    .attr('font-family', 'Inter, sans-serif').text('Avg. nDCG@10 (BEIR)');

  // Find best per dataset size
  const bestPerDS = VOCAB_DATA.datasetSizes.map((_, di) => {
    let best = -Infinity;
    VOCAB_DATA.vocabs.forEach(v => { if (v.values[di] > best) best = v.values[di]; });
    return best;
  });

  // Bars
  VOCAB_DATA.datasetSizes.forEach((ds, di) => {
    const batchGroup = g.append('g').attr('transform', `translate(${x0(ds)},0)`);

    VOCAB_DATA.vocabs.forEach(vocab => {
      const val = vocab.values[di];
      const barX = x1(vocab.name);
      const barH = chartH - y(val);
      const isBest = val === bestPerDS[di];

      batchGroup.append('rect')
        .attr('x', barX).attr('y', y(val)).attr('width', x1.bandwidth()).attr('height', barH)
        .attr('rx', 3).attr('fill', vocab.color).attr('opacity', 0.85);

      // Value label
      batchGroup.append('text')
        .attr('x', barX + x1.bandwidth() / 2).attr('y', y(val) - 4)
        .attr('text-anchor', 'middle')
        .attr('font-size', '10px').attr('font-weight', isBest ? '700' : '500')
        .attr('fill', isBest ? vocab.color : '#64748b')
        .attr('font-family', 'Inter, sans-serif')
        .text(val.toFixed(1));
    });
  });

  // Legend
  const legend = svg.append('g').attr('transform', `translate(${margin.left + 8}, ${margin.top - 22})`);
  VOCAB_DATA.vocabs.forEach((vocab, i) => {
    const lg = legend.append('g').attr('transform', `translate(${i * 120}, 0)`);
    lg.append('rect').attr('width', 12).attr('height', 12).attr('rx', 2).attr('fill', vocab.color);
    lg.append('text').attr('x', 16).attr('y', 10).attr('font-size', '11px')
      .attr('fill', '#475569').attr('font-family', 'Inter, sans-serif').text(`${vocab.name} vocab`);
  });
}

// ==================== 3x DEEPER CHART ====================

// Shared height for the two side-by-side result charts
const RESULT_CHART_HEIGHT = 340;

// Avg. MTEB score (47 tasks). Values from RESULTS_DATA ("Avg." column); at 30k all
// MoVE variants are the plain 30k model.
const DEEPER_DATA = {
  vocabSizes: ['30k', '200k', '500k'],
  reference: { value: 57.20, label: '12 layers, 30k vocab' },
  models: [
    { name: '12-layer + MoVE', color: '#4a6fa5', scores: [57.20, 58.50, 58.94] },
    { name: '4-layer + MoVE', color: '#e15759', scores: [55.93, 56.68, 57.23] },
    { name: '4-layer, naive', color: '#94a3b8', scores: [55.93, 55.61, 54.65] },
  ]
};

function renderDeeperChart() {
  const container = document.getElementById('deeper-chart-container');
  if (!container) return;

  const width = container.clientWidth;
  const height = RESULT_CHART_HEIGHT;
  const margin = { top: 50, right: 30, bottom: 55, left: 55 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const svg = d3.select('#deeper-chart-svg');
  svg.selectAll('*').remove();
  svg.attr('viewBox', `0 0 ${width} ${height}`).attr('width', width).attr('height', height);

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

  const x = d3.scalePoint().domain(DEEPER_DATA.vocabSizes).range([0, chartW]).padding(0.3);
  const y = d3.scaleLinear().domain([54, 60]).range([chartH, 0]);

  // Gridlines
  g.selectAll('.grid-line')
    .data(y.ticks(6)).enter().append('line')
    .attr('x1', 0).attr('x2', chartW)
    .attr('y1', d => y(d)).attr('y2', d => y(d))
    .attr('stroke', '#e2e8f0').attr('stroke-dasharray', '2,2');

  // Axes
  g.append('g').attr('transform', `translate(0,${chartH})`)
    .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
    .selectAll('text').style('font-size', '12px').style('font-family', 'Inter, sans-serif');
  g.append('g').call(d3.axisLeft(y).ticks(6))
    .selectAll('text').style('font-size', '11px').style('font-family', 'Inter, sans-serif');

  svg.append('text')
    .attr('x', margin.left + chartW / 2).attr('y', height - 6)
    .attr('text-anchor', 'middle').attr('font-size', '12px').attr('fill', '#64748b')
    .attr('font-family', 'Inter, sans-serif').text('Vocabulary Size');
  svg.append('text')
    .attr('transform', 'rotate(-90)').attr('x', -(margin.top + chartH / 2)).attr('y', 14)
    .attr('text-anchor', 'middle').attr('font-size', '12px').attr('fill', '#64748b')
    .attr('font-family', 'Inter, sans-serif').text('Avg. MTEB score (47 tasks)');

  // Reference: the 3x deeper model with a standard vocabulary
  const refY = y(DEEPER_DATA.reference.value);
  g.append('line')
    .attr('x1', 0).attr('x2', chartW).attr('y1', refY).attr('y2', refY)
    .attr('stroke', '#10b981').attr('stroke-width', 1.5).attr('stroke-dasharray', '6,4');
  g.append('text')
    .attr('x', x('200k')).attr('y', refY - 7).attr('text-anchor', 'middle')
    .attr('font-size', '10.5px').attr('font-weight', '600').attr('fill', '#10b981')
    .attr('font-family', 'Inter, sans-serif')
    .attr('stroke', '#fff').attr('stroke-width', 3).attr('paint-order', 'stroke')
    .text(`${DEEPER_DATA.reference.label} (3\u00d7 deeper)`);

  DEEPER_DATA.models.forEach(model => {
    const lineData = DEEPER_DATA.vocabSizes.map((v, i) => ({
      x: x(v), y: y(model.scores[i]), val: model.scores[i], v
    }));

    g.append('path')
      .datum(lineData)
      .attr('d', d3.line().x(d => d.x).y(d => d.y))
      .attr('fill', 'none')
      .attr('stroke', model.color)
      .attr('stroke-width', 2.5)
      .attr('stroke-linejoin', 'round');

    g.selectAll(null)
      .data(lineData).enter().append('circle')
      .attr('cx', d => d.x).attr('cy', d => d.y)
      .attr('r', 5).attr('fill', model.color).attr('stroke', '#fff').attr('stroke-width', 2);
  });

  // Value labels. Where models share a value (all start from the same 30k model)
  // label it once; the lowest value at each size goes below its point.
  DEEPER_DATA.vocabSizes.forEach((v, i) => {
    const seen = new Set();
    const vals = DEEPER_DATA.models.map(m => m.scores[i]);
    const lowest = Math.min(...vals);
    DEEPER_DATA.models.forEach(model => {
      const val = model.scores[i];
      if (seen.has(val)) return;
      seen.add(val);
      const shared = vals.filter(x => x === val).length > 1;
      // a label above the point would sit on the reference line: put it below instead
      const hitsRef = refY > y(val) - 24 && refY < y(val) - 6;
      g.append('text')
        .attr('x', x(v)).attr('y', val === lowest || hitsRef ? y(val) + 20 : y(val) - 12)
        .attr('text-anchor', 'middle').attr('font-size', '11px')
        .attr('fill', shared ? '#475569' : model.color).attr('font-weight', '600')
        .attr('font-family', 'Inter, sans-serif')
        .attr('stroke', '#fff').attr('stroke-width', 3).attr('paint-order', 'stroke')
        .text(val.toFixed(2));
    });
  });

  // Legend, wrapping onto extra rows when the chart is narrow
  const legend = svg.append('g').attr('transform', `translate(${margin.left + 10}, 8)`);
  let lx = 0, ly = 0;
  DEEPER_DATA.models.forEach(model => {
    const lg = legend.append('g');
    lg.append('line').attr('x1', 0).attr('y1', 6).attr('x2', 20).attr('y2', 6)
      .attr('stroke', model.color).attr('stroke-width', 2.5);
    lg.append('circle').attr('cx', 10).attr('cy', 6).attr('r', 4)
      .attr('fill', model.color).attr('stroke', '#fff').attr('stroke-width', 1.5);
    const t = lg.append('text').attr('x', 26).attr('y', 10).attr('font-size', '11px')
      .attr('fill', '#475569').attr('font-family', 'Inter, sans-serif').text(model.name);
    const w = 26 + t.node().getComputedTextLength() + 18;
    if (lx > 0 && lx + w > chartW) { lx = 0; ly += 16; }
    lg.attr('transform', `translate(${lx}, ${ly})`);
    lx += w;
  });
}

// ==================== LATENCY SPEEDUP CHART ====================

const LATENCY_DATA = {
  batchSizes: [1, 32, 256],
  models: [
    { name: 'BERT-4L (30k)', color: '#94a3b8', corpus: [2.82, 3.14, 5.81] },
    { name: 'MoVE (500k)', color: '#e15759', corpus: [2.59, 2.68, 3.79] },
  ]
};

function renderLatencyChart() {
  const container = document.getElementById('latency-chart-container');
  if (!container) return;

  const width = container.clientWidth;
  const height = RESULT_CHART_HEIGHT;
  const margin = { top: 50, right: 30, bottom: 55, left: 55 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;

  const svg = d3.select('#latency-chart-svg');
  svg.selectAll('*').remove();
  svg.attr('viewBox', `0 0 ${width} ${height}`).attr('width', width).attr('height', height);

  const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

  const x = d3.scalePoint().domain(LATENCY_DATA.batchSizes.map(String)).range([0, chartW]).padding(0.3);
  const y = d3.scaleLinear().domain([0, 7]).range([chartH, 0]);

  // Gridlines
  g.selectAll('.grid-line')
    .data(y.ticks(6)).enter().append('line')
    .attr('x1', 0).attr('x2', chartW)
    .attr('y1', d => y(d)).attr('y2', d => y(d))
    .attr('stroke', '#e2e8f0').attr('stroke-dasharray', '2,2');

  // Axes
  g.append('g').attr('transform', `translate(0,${chartH})`)
    .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
    .selectAll('text').style('font-size', '12px').style('font-family', 'Inter, sans-serif');
  g.append('g').call(d3.axisLeft(y).ticks(6).tickFormat(d => d + ' ms'))
    .selectAll('text').style('font-size', '11px').style('font-family', 'Inter, sans-serif');

  // X-axis label
  svg.append('text')
    .attr('x', margin.left + chartW / 2).attr('y', height - 6)
    .attr('text-anchor', 'middle').attr('font-size', '12px').attr('fill', '#64748b')
    .attr('font-family', 'Inter, sans-serif').text('Batch Size');

  // Y-axis label
  svg.append('text')
    .attr('transform', 'rotate(-90)').attr('x', -(margin.top + chartH / 2)).attr('y', 14)
    .attr('text-anchor', 'middle').attr('font-size', '12px').attr('fill', '#64748b')
    .attr('font-family', 'Inter, sans-serif').text('Latency (ms / batch)');

  // Draw lines and points for each model
  LATENCY_DATA.models.forEach(model => {
    const lineData = LATENCY_DATA.batchSizes.map((bs, i) => ({
      x: x(String(bs)), y: y(model.corpus[i]), val: model.corpus[i], bs
    }));

    // Line
    const line = d3.line().x(d => d.x).y(d => d.y).curve(d3.curveMonotoneX);
    g.append('path')
      .datum(lineData)
      .attr('d', line)
      .attr('fill', 'none')
      .attr('stroke', model.color)
      .attr('stroke-width', 2.5)
      .attr('stroke-linejoin', 'round');

    // Points
    g.selectAll(`.dot-${model.name.replace(/[^a-z0-9]/gi, '')}`)
      .data(lineData).enter().append('circle')
      .attr('cx', d => d.x).attr('cy', d => d.y)
      .attr('r', 5).attr('fill', model.color).attr('stroke', '#fff').attr('stroke-width', 2);

    // Value labels: at each batch size the higher value is labelled above its point,
    // the lower one below, so close values don't collide
    lineData.forEach((d, i) => {
      const isLowest = d.val === Math.min(...LATENCY_DATA.models.map(m => m.corpus[i]));
      g.append('text')
        .attr('x', d.x).attr('y', isLowest ? d.y + 20 : d.y - 12)
        .attr('stroke', '#fff').attr('stroke-width', 3).attr('paint-order', 'stroke')
        .attr('text-anchor', 'middle').attr('font-size', '11px')
        .attr('fill', model.color).attr('font-weight', '600')
        .attr('font-family', 'Inter, sans-serif')
        .text(d.val.toFixed(2));
    });
  });

  // Speedup annotation at batch 256
  const baselineY = y(LATENCY_DATA.models[0].corpus[2]);
  const moveY = y(LATENCY_DATA.models[1].corpus[2]);
  const x256 = x('256');
  const speedupPct = ((1 - LATENCY_DATA.models[1].corpus[2] / LATENCY_DATA.models[0].corpus[2]) * 100).toFixed(0);

  // Vertical bracket line between the two points
  const bracketX = x256 + 28;
  g.append('line')
    .attr('x1', bracketX).attr('y1', baselineY)
    .attr('x2', bracketX).attr('y2', moveY)
    .attr('stroke', '#10b981').attr('stroke-width', 2);
  g.append('line')
    .attr('x1', bracketX - 5).attr('y1', baselineY)
    .attr('x2', bracketX + 5).attr('y2', baselineY)
    .attr('stroke', '#10b981').attr('stroke-width', 2);
  g.append('line')
    .attr('x1', bracketX - 5).attr('y1', moveY)
    .attr('x2', bracketX + 5).attr('y2', moveY)
    .attr('stroke', '#10b981').attr('stroke-width', 2);

  // Speedup label
  g.append('text')
    .attr('x', bracketX + 8).attr('y', (baselineY + moveY) / 2 + 4)
    .attr('font-size', '13px').attr('fill', '#10b981').attr('font-weight', '700')
    .attr('font-family', 'Inter, sans-serif')
    .text(`${speedupPct}%`);
  g.append('text')
    .attr('x', bracketX + 8).attr('y', (baselineY + moveY) / 2 + 18)
    .attr('font-size', '10px').attr('fill', '#10b981').attr('font-weight', '600')
    .attr('font-family', 'Inter, sans-serif')
    .text('faster');

  // Legend
  const legend = svg.append('g').attr('transform', `translate(${margin.left + 10}, 8)`);
  LATENCY_DATA.models.forEach((model, i) => {
    const lg = legend.append('g').attr('transform', `translate(${i * 160}, 0)`);
    lg.append('line').attr('x1', 0).attr('y1', 6).attr('x2', 20).attr('y2', 6)
      .attr('stroke', model.color).attr('stroke-width', 2.5);
    lg.append('circle').attr('cx', 10).attr('cy', 6).attr('r', 4)
      .attr('fill', model.color).attr('stroke', '#fff').attr('stroke-width', 1.5);
    lg.append('text').attr('x', 26).attr('y', 10).attr('font-size', '11px')
      .attr('fill', '#475569').attr('font-family', 'Inter, sans-serif').text(model.name);
  });
}

// ==================== RESULTS TABLE TOGGLE ====================

function setupResultsToggle() {
  document.querySelectorAll('.results-model-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.results-model-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentSortCol = -1;
      currentSortDir = 1;
      renderResultsTable(btn.dataset.model);
    });
  });
}

// ==================== INIT ====================

document.addEventListener('DOMContentLoaded', () => {
  renderVocabChart();
  renderDeeperChart();
  renderLatencyChart();
  setupResultsToggle();


  // Re-render charts on resize
  window.addEventListener('resize', () => {
    renderVocabChart();
    renderDeeperChart();
    renderLatencyChart();
  });
});
