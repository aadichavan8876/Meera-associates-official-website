/**
 * MEERA ASSOCIATES - STANDARDIZED SCRIP DETAIL SCRIPT
 * Parity with scripts/ncdex/ncdex.js: ISIN copy button + interactive Chart.js graph.
 * Note: FAQ accordion click handling (.faq-accordion / .faq-item) is managed globally by ../../script.js.
 */

document.addEventListener('DOMContentLoaded', () => {
    initIsinCopyButton();
    initScripFinancialChart();
});

function initIsinCopyButton() {
    const badgeBtn = document.getElementById('copy-isin-btn');
    if (!badgeBtn) return;

    badgeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isin = badgeBtn.getAttribute('data-isin');
        if (!isin) return;
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(isin)
                .then(() => showCopiedState(badgeBtn))
                .catch(() => fallbackCopyText(isin, badgeBtn));
        } else {
            fallbackCopyText(isin, badgeBtn);
        }
    });
}

function fallbackCopyText(text, badgeBtn) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '0';
    ta.style.left = '-999999px';
    ta.setAttribute('readonly', '');
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
        if (document.execCommand('copy')) showCopiedState(badgeBtn);
    } catch (err) {
        console.error('Copy failed:', err);
    } finally {
        document.body.removeChild(ta);
    }
}

function showCopiedState(badgeBtn) {
    const statusEl = document.getElementById('copy-status-text');
    if (!statusEl) return;
    const orig = statusEl.textContent;
    statusEl.textContent = '✓ Copied!';
    statusEl.style.color = '#4ade80';
    badgeBtn.style.borderColor = '#22c55e';
    badgeBtn.style.backgroundColor = '#1e293b';

    setTimeout(() => {
        statusEl.textContent = orig;
        statusEl.style.color = '#94a3b8';
        badgeBtn.style.borderColor = '#334155';
        badgeBtn.style.backgroundColor = '#0f172a';
    }, 2000);
}

function initScripFinancialChart() {
    const dataEl = document.getElementById('scrip-chart-data');
    const container = document.getElementById('scrip-fin-graph-container');
    const canvas = document.getElementById('scrip-fin-canvas');
    if (!dataEl || !container || !canvas || typeof Chart === 'undefined') return;

    let payload;
    try {
        payload = JSON.parse(dataEl.textContent);
    } catch (e) {
        return;
    }

    const years = payload.years || [];
    const seriesList = (payload.series || []).filter(s => Array.isArray(s.data) && s.data.some(v => v !== null && v !== undefined));
    if (!years.length || !seriesList.length) return;

    let currentMetric = 'all';
    let currentType = 'bar';
    let chartInstance = null;

    function buildDatasets(metric, type) {
        const isLine = type === 'line';
        const chosen = metric === 'all' ? seriesList : seriesList.filter(s => s.key === metric);
        return chosen.map(s => ({
            label: s.label,
            data: s.data,
            type: isLine ? 'line' : 'bar',
            backgroundColor: isLine ? s.bg : s.color,
            borderColor: s.color,
            borderWidth: isLine ? 3 : 1,
            borderRadius: isLine ? 0 : 6,
            tension: 0.35,
            fill: isLine && chosen.length === 1,
            pointBackgroundColor: '#ffffff',
            pointBorderColor: s.color,
            pointBorderWidth: 2,
            pointRadius: isLine ? 5 : 0,
            pointHoverRadius: 7
        }));
    }

    function renderChart() {
        if (chartInstance) chartInstance.destroy();
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
        const unitLabel = payload.unit || '₹ Cr';

        chartInstance = new Chart(canvas.getContext('2d'), {
            type: currentType,
            data: { labels: years, datasets: buildDatasets(currentMetric, currentType) },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#475569',
                            font: { family: "'Plus Jakarta Sans', sans-serif", weight: '600', size: isMobile ? 10 : 12 },
                            usePointStyle: true,
                            padding: isMobile ? 8 : 16,
                            boxWidth: isMobile ? 8 : 12
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.94)',
                        titleColor: '#ffffff',
                        bodyColor: '#e2e8f0',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (ctx) => {
                                if (ctx.parsed.y === null || ctx.parsed.y === undefined) return `${ctx.dataset.label}: Not Disclosed / NA`;
                                return `${ctx.dataset.label}: ${Number(ctx.parsed.y).toLocaleString('en-IN', { maximumFractionDigits: 2 })} ${unitLabel}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: '#e2e8f0', drawBorder: false },
                        ticks: { color: '#475569', font: { family: "'Plus Jakarta Sans', sans-serif", weight: '600', size: isMobile ? 10 : 12 } }
                    },
                    y: {
                        beginAtZero: true,
                        grid: { color: '#e2e8f0', drawBorder: false },
                        ticks: {
                            color: '#475569',
                            font: { family: "'Plus Jakarta Sans', sans-serif", size: isMobile ? 9.5 : 11 },
                            callback: val => `${val} ${unitLabel}`
                        }
                    }
                }
            }
        });
    }

    container.querySelectorAll('.fin-metric-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.fin-metric-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMetric = btn.getAttribute('data-metric') || 'all';
            renderChart();
        });
    });

    container.querySelectorAll('.fin-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.fin-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentType = btn.getAttribute('data-type') || 'bar';
            renderChart();
        });
    });

    renderChart();
}
