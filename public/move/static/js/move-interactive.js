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

// ==================== EXPERT ROUTING VISUALIZATION ====================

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

  // Tooltip
  const tooltip = d3.select('#vocab-tooltip');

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

      const bar = batchGroup.append('rect')
        .attr('x', barX).attr('y', y(val)).attr('width', x1.bandwidth()).attr('height', barH)
        .attr('rx', 3).attr('fill', vocab.color).attr('opacity', 0.85)
        .style('cursor', 'pointer');

      // Hover effects
      bar.on('mouseover', function(event) {
        d3.select(this).attr('opacity', 1).attr('stroke', '#1e293b').attr('stroke-width', 1.5);
        tooltip.style('display', 'block')
          .html(`<strong>${vocab.name} vocabulary</strong><br>${ds} pairs: <strong>${val.toFixed(1)}</strong> nDCG@10${isBest ? ' ★ best' : ''}`)
          .style('left', (event.pageX + 12) + 'px')
          .style('top', (event.pageY - 28) + 'px');
      }).on('mouseout', function() {
        d3.select(this).attr('opacity', 0.85).attr('stroke', 'none');
        tooltip.style('display', 'none');
      });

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
  // Match the height of the adjacent 3x_deeper image if available
  const adjacentImg = document.querySelector('img[alt="MoVE vs 3x deeper model"]');
  const height = adjacentImg && adjacentImg.naturalHeight > 0
    ? Math.round(adjacentImg.clientHeight)
    : 300;
  const margin = { top: 30, right: 30, bottom: 55, left: 55 };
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

  // Tooltip
  const tooltip = d3.select('#latency-tooltip');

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
      .attr('r', 5).attr('fill', model.color).attr('stroke', '#fff').attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function(event, d) {
        d3.select(this).attr('r', 7);
        tooltip.style('display', 'block')
          .html(`<strong>${model.name}</strong><br>Batch ${d.bs}: ${d.val.toFixed(2)} ms`)
          .style('left', (event.pageX + 12) + 'px')
          .style('top', (event.pageY - 28) + 'px');
      })
      .on('mouseout', function() {
        d3.select(this).attr('r', 5);
        tooltip.style('display', 'none');
      });

    // Value labels at each point
    lineData.forEach(d => {
      g.append('text')
        .attr('x', d.x).attr('y', d.y - 12)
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
  const legend = svg.append('g').attr('transform', `translate(${margin.left + 10}, ${margin.top - 18})`);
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

// Simulated vocabulary decomposition and expert assignment
// In reality this would come from a tokenizer; here we simulate it for demonstration
const SIMULATED_VOCAB = {
  "mercedes": { base: ["mer", "ce", "des"], expert: 359 },
  "benz": { base: ["benz"], expert: 142 },
  "car": { base: ["car"], expert: 19 },
  "showroom": { base: ["show", "room"], expert: 762 },
  "transformer": { base: ["trans", "form", "er"], expert: 501 },
  "language": { base: ["lang", "ua", "ge"], expert: 88 },
  "model": { base: ["mod", "el"], expert: 205 },
  "vocabulary": { base: ["voc", "ab", "ul", "ary"], expert: 433 },
  "embedding": { base: ["em", "bed", "ding"], expert: 612 },
  "encoder": { base: ["en", "co", "der"], expert: 77 },
  "mixture": { base: ["mix", "ture"], expert: 318 },
  "expert": { base: ["ex", "pert"], expert: 55 },
  "token": { base: ["to", "ken"], expert: 291 },
  "representation": { base: ["re", "pre", "sent", "ation"], expert: 144 },
  "learning": { base: ["learn", "ing"], expert: 367 },
  "neural": { base: ["neur", "al"], expert: 488 },
  "network": { base: ["net", "work"], expert: 203 },
  "attention": { base: ["at", "ten", "tion"], expert: 92 },
  "scaling": { base: ["scal", "ing"], expert: 156 },
  "training": { base: ["train", "ing"], expert: 445 },
  "inference": { base: ["in", "fer", "ence"], expert: 278 },
  "retrieval": { base: ["re", "triev", "al"], expert: 519 },
  "search": { base: ["search"], expert: 34 },
  "document": { base: ["doc", "um", "ent"], expert: 661 },
  "query": { base: ["quer", "y"], expert: 113 },
  "sentence": { base: ["sent", "ence"], expert: 389 },
  "contrastive": { base: ["con", "trast", "ive"], expert: 247 },
  "the": { base: ["the"], expert: 2 },
  "is": { base: ["is"], expert: 1 },
  "a": { base: ["a"], expert: 1 },
  "of": { base: ["of"], expert: 2 },
  "in": { base: ["in"], expert: 3 },
  "for": { base: ["for"], expert: 5 },
  "and": { base: ["and"], expert: 3 },
  "to": { base: ["to"], expert: 2 },
  "with": { base: ["with"], expert: 7 },
  "deep": { base: ["deep"], expert: 189 },
  "text": { base: ["text"], expert: 42 },
  "input": { base: ["in", "put"], expert: 166 },
  "output": { base: ["out", "put"], expert: 167 },
  "batch": { base: ["batch"], expert: 231 },
  "size": { base: ["size"], expert: 98 },
  "data": { base: ["da", "ta"], expert: 301 },
  "performance": { base: ["per", "form", "ance"], expert: 472 },
  "bert": { base: ["bert"], expert: 11 },
  "hello": { base: ["hel", "lo"], expert: 412 },
  "world": { base: ["world"], expert: 58 },
  "information": { base: ["in", "form", "ation"], expert: 533 },
  "benchmark": { base: ["bench", "mark"], expert: 716 },
};

// Expert color palette (hash-based, deterministic)
function expertColor(expertId) {
  const colors = [
    '#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f',
    '#edc948', '#b07aa1', '#ff9da7', '#9c755f', '#bab0ac',
    '#86bcb6', '#8cd17d', '#b6992d', '#499894', '#d37295',
    '#a0cbe8', '#ffbe7d', '#8b8b8b', '#d4a6c8', '#fabfd2'
  ];
  return colors[expertId % colors.length];
}

function tokenize(text) {
  const words = text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(w => w);
  return words.map(word => {
    if (SIMULATED_VOCAB[word]) {
      return { token: word, ...SIMULATED_VOCAB[word] };
    }
    // Fallback: simulate decomposition
    const base = [];
    let remaining = word;
    while (remaining.length > 0) {
      const chunkSize = Math.min(2 + Math.floor(Math.random() * 3), remaining.length);
      base.push(remaining.slice(0, chunkSize));
      remaining = remaining.slice(chunkSize);
    }
    // Hash to get a deterministic expert
    let hash = 0;
    for (let i = 0; i < word.length; i++) {
      hash = ((hash << 5) - hash + word.charCodeAt(i)) & 0x7fffffff;
    }
    return { token: word, base, expert: hash % 1000 };
  });
}

function runRoutingVisualization() {
  const input = document.getElementById('routing-input').value.trim();
  if (!input) return;

  const tokens = tokenize(input);
  const svg = d3.select('#routing-viz-svg');
  svg.selectAll('*').remove();

  const containerEl = document.getElementById('routing-viz-container');
  const width = containerEl.clientWidth - 48;
  const tokenCount = tokens.length;

  // Layout: 5 rows showing the full pipeline
  const row1Y = 45;   // Row 1: Routing vocab tokens (Vl)
  const row2Y = 130;  // Row 2: Base vocab tokens (Vs) — decomposition
  const row3Y = 215;  // Row 3: Embedding lookup (Evs)
  const row4Y = 300;  // Row 4: Expert processing
  const row5Y = 385;  // Row 5: Aggregated output embedding (Evl)
  const svgHeight = 440;

  const tokenSpacing = Math.min(180, (width - 60) / tokenCount);
  const startX = Math.max(100, (width - (tokenCount - 1) * tokenSpacing) / 2);

  svg.attr('viewBox', `0 0 ${width} ${svgHeight}`).attr('height', svgHeight);

  // Define arrowhead marker
  svg.append('defs').append('marker')
    .attr('id', 'arrowhead').attr('viewBox', '0 0 10 7')
    .attr('refX', 10).attr('refY', 3.5)
    .attr('markerWidth', 8).attr('markerHeight', 6)
    .attr('orient', 'auto')
    .append('polygon').attr('points', '0 0, 10 3.5, 0 7').attr('fill', '#94a3b8');

  // Row labels (left side)
  const labelX = 8;
  const labels = [
    { y: row1Y, text: 'Routing Vocab (Vₗ)', sub: 'tokenize with large vocab' },
    { y: row2Y, text: 'Decompose → Base Vocab (Vₛ)', sub: '' },
    { y: row3Y, text: 'Embedding Lookup (E_Vₛ)', sub: 'look up base embeddings' },
    { y: row4Y, text: 'Expert Processing', sub: 'expert transforms embeddings' },
    { y: row5Y, text: 'Output Embedding (E_Vₗ)', sub: 'mean-pool → routing embedding' },
  ];
  labels.forEach(l => {
    svg.append('text').attr('x', labelX).attr('y', l.y - 18)
      .attr('class', 'routing-label').text(l.text);
  });

  // Horizontal separator lines between rows
  [row1Y + 22, row2Y + 22, row3Y + 22, row4Y + 22].forEach(y => {
    svg.append('line').attr('x1', 0).attr('y1', y).attr('x2', width).attr('y2', y)
      .attr('stroke', '#e2e8f0').attr('stroke-dasharray', '4,4');
  });

  tokens.forEach((tok, i) => {
    const cx = startX + i * tokenSpacing;
    const color = expertColor(tok.expert);

    // ── Row 1: Routing vocab token ──
    svg.append('rect')
      .attr('x', cx - 48).attr('y', row1Y - 15).attr('width', 96).attr('height', 30)
      .attr('rx', 6).attr('fill', color).attr('opacity', 0.15)
      .attr('stroke', color).attr('stroke-width', 1.5);
    svg.append('text')
      .attr('x', cx).attr('y', row1Y + 5).attr('text-anchor', 'middle')
      .attr('class', 'routing-token-text').text(tok.token);

    // Arrow: row1 → row2
    svg.append('line')
      .attr('x1', cx).attr('y1', row1Y + 15)
      .attr('x2', cx).attr('y2', row2Y - 18)
      .attr('stroke', '#94a3b8').attr('stroke-width', 1.2)
      .attr('marker-end', 'url(#arrowhead)');

    // ── Row 2: Base vocab tokens ──
    const baseSpacing = Math.min(38, 80 / tok.base.length);
    const baseStartX = cx - ((tok.base.length - 1) * baseSpacing) / 2;

    tok.base.forEach((bt, j) => {
      const bx = baseStartX + j * baseSpacing;

      // Base token pill
      svg.append('rect')
        .attr('x', bx - 22).attr('y', row2Y - 12).attr('width', 44).attr('height', 24)
        .attr('rx', 4).attr('fill', '#fff').attr('stroke', color).attr('stroke-width', 1);
      svg.append('text')
        .attr('x', bx).attr('y', row2Y + 4).attr('text-anchor', 'middle')
        .attr('class', 'routing-base-text').text(bt);

      // Arrow: row2 → row3 (embedding lookup)
      svg.append('line')
        .attr('x1', bx).attr('y1', row2Y + 12)
        .attr('x2', bx).attr('y2', row3Y - 16)
        .attr('stroke', '#94a3b8').attr('stroke-width', 1).attr('stroke-dasharray', '3,2')
        .attr('marker-end', 'url(#arrowhead)');

      // ── Row 3: Embedding vector (small bar visualization) ──
      const embW = 36, embH = 18;
      const embX = bx - embW / 2;
      // Draw a mini embedding bar
      svg.append('rect')
        .attr('x', embX).attr('y', row3Y - embH / 2).attr('width', embW).attr('height', embH)
        .attr('rx', 3).attr('fill', color).attr('opacity', 0.25)
        .attr('stroke', color).attr('stroke-width', 0.8);
      // Mini bars inside to suggest a vector
      const numBars = 5;
      const barW = (embW - 6) / numBars;
      for (let b = 0; b < numBars; b++) {
        const barH = 3 + Math.abs(Math.sin(bt.charCodeAt(0) * 0.7 + b * 1.3)) * (embH - 6);
        svg.append('rect')
          .attr('x', embX + 3 + b * barW).attr('y', row3Y + embH / 2 - barH - 1)
          .attr('width', barW - 1.5).attr('height', barH)
          .attr('rx', 1).attr('fill', color).attr('opacity', 0.6);
      }
      // label
      svg.append('text')
        .attr('x', bx).attr('y', row3Y + embH / 2 + 12).attr('text-anchor', 'middle')
        .attr('font-size', '10px').attr('fill', '#64748b').attr('font-family', 'Inter, sans-serif')
        .text(`e(${bt})`);

      // Arrow: row3 → row4 (feed into expert)
      svg.append('line')
        .attr('x1', bx).attr('y1', row3Y + embH / 2 + 12)
        .attr('x2', cx).attr('y2', row4Y - 18)
        .attr('stroke', color).attr('stroke-width', 1.2).attr('opacity', 0.6)
        .attr('marker-end', 'url(#arrowhead)');
    });

    // ── Row 4: Expert box ──
    svg.append('rect')
      .attr('x', cx - 45).attr('y', row4Y - 16).attr('width', 90).attr('height', 32)
      .attr('rx', 6).attr('fill', color).attr('opacity', 0.85);
    svg.append('text')
      .attr('x', cx).attr('y', row4Y + 5).attr('text-anchor', 'middle')
      .attr('class', 'routing-expert-text').text(`Expert ${tok.expert}`);

    // Arrow: row4 → row5 with "mean pool" label
    svg.append('line')
      .attr('x1', cx).attr('y1', row4Y + 16)
      .attr('x2', cx).attr('y2', row5Y - 18)
      .attr('stroke', color).attr('stroke-width', 1.5)
      .attr('marker-end', 'url(#arrowhead)');
    svg.append('text')
      .attr('x', cx + 8).attr('y', (row4Y + 16 + row5Y - 18) / 2 + 3)
      .attr('font-size', '9.5px').attr('fill', '#64748b').attr('font-family', 'Inter, sans-serif')
      .attr('font-style', 'italic')
      .text('aggregate');

    // ── Row 5: Output embedding (larger, final) ──
    const outW = 60, outH = 22;
    svg.append('rect')
      .attr('x', cx - outW / 2).attr('y', row5Y - outH / 2).attr('width', outW).attr('height', outH)
      .attr('rx', 5).attr('fill', color).attr('opacity', 0.3)
      .attr('stroke', color).attr('stroke-width', 1.5);
    // Mini bars for output embedding
    const outBars = 8;
    const outBarW = (outW - 6) / outBars;
    for (let b = 0; b < outBars; b++) {
      const barH = 3 + Math.abs(Math.sin(tok.token.charCodeAt(0) * 0.5 + b * 0.9)) * (outH - 6);
      svg.append('rect')
        .attr('x', cx - outW / 2 + 3 + b * outBarW).attr('y', row5Y + outH / 2 - barH - 1)
        .attr('width', outBarW - 1.5).attr('height', barH)
        .attr('rx', 1).attr('fill', color).attr('opacity', 0.7);
    }
    svg.append('text')
      .attr('x', cx).attr('y', row5Y + outH / 2 + 13).attr('text-anchor', 'middle')
      .attr('font-size', '11px').attr('fill', color).attr('font-weight', '600')
      .attr('font-family', 'Inter, sans-serif')
      .text(`E(${tok.token})`);
  });
}

// ==================== t-SNE TOGGLE ====================

function setupTsneToggle() {
  document.querySelectorAll('.tsne-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tsne-toggle-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const view = btn.dataset.view;
      document.getElementById('tsne-all-view').style.display = view === 'all' ? '' : 'none';
      document.getElementById('tsne-single-view').style.display = view === 'single' ? '' : 'none';
    });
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
  renderLatencyChart();
  setupResultsToggle();
  setupTsneToggle();

  // Re-render latency chart once the adjacent image loads to match its height
  const adjacentImg = document.querySelector('img[alt="MoVE vs 3x deeper model"]');
  if (adjacentImg) {
    adjacentImg.addEventListener('load', () => renderLatencyChart());
  }

  // Auto-run routing visualization with default text
  setTimeout(() => {
    runRoutingVisualization();
  }, 300);

  // Re-render charts on resize
  window.addEventListener('resize', () => {
    renderVocabChart();
    renderLatencyChart();
  });
});
