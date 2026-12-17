/**
 * TRL KROSAKI REFRACTORIES LTD (trlkrosaki) - INTERACTIVE SCRIPT
 * Handles Chart.js financial visualization, FAQ accordion & clipboard ISIN copying.
 */

document.addEventListener('DOMContentLoaded', () => {
    initIsinCopyFeature();
    initTrlKrosakiFinancialChart();
    initFaqAccordion();
});

function initIsinCopyFeature() {
    const isinBadges = document.querySelectorAll('.isin-copy-badge');
    if (!isinBadges.length) return;

    isinBadges.forEach(badge => {
        badge.addEventListener('click', (e) => {
            e.preventDefault();
            const isin = badge.getAttribute('data-isin');
            if (isin) copyIsinCode(isin, badge);
        });
    });
}

function copyIsinCode(text, element) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showCopiedState(element);
        }).catch(() => {
            fallbackCopyIsin(text, element);
        });
    } else {
        fallbackCopyIsin(text, element);
    }
}

function fallbackCopyIsin(text, element) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-9999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showCopiedState(element);
    } catch (err) {
        console.error('Failed to copy ISIN:', err);
    }
    document.body.removeChild(textArea);
}

function showCopiedState(element) {
    const iconSpan = element.querySelector('.copy-icon');
    const origText = iconSpan ? iconSpan.textContent : '';
    element.classList.add('copied');
    if (iconSpan) iconSpan.textContent = '✓ Copied';

    setTimeout(() => {
        element.classList.remove('copied');
        if (iconSpan) iconSpan.textContent = origText || '📋';
    }, 2000);
}

function initTrlKrosakiFinancialChart() {
    const container = document.getElementById('trlkrosaki-financial-chart-container');
    const canvas = document.getElementById('trlkrosakiFinancialChart');
    if (!container || !canvas || typeof Chart === 'undefined') return;

    let currentMetric = 'all';
    let currentType = 'bar';
    let chartInstance = null;

    const years = ['FY 2025-26'];

    function getDatasets(metric, type) {
        const isLine = type === 'line';
        if (metric === 'all') {
            return [
                {
                    label: 'Gross Revenue (₹ Cr)',
                    data: [2881],
                    type: isLine ? 'line' : 'bar',
                    backgroundColor: '#0284c7',
                    borderColor: '#0284c7',
                    borderWidth: isLine ? 3 : 1,
                    borderRadius: isLine ? 0 : 6,
                    yAxisID: 'y',
                    pointRadius: isLine ? 6 : 0,
                    order: 2
                },
                {
                    label: 'Profit Before Tax (₹ Cr)',
                    data: [291],
                    type: isLine ? 'line' : 'bar',
                    backgroundColor: '#0d9488',
                    borderColor: '#0d9488',
                    borderWidth: isLine ? 3 : 1,
                    borderRadius: isLine ? 0 : 6,
                    yAxisID: 'y',
                    pointRadius: isLine ? 6 : 0,
                    order: 3
                },
                {
                    label: 'Profit After Tax (₹ Cr)',
                    data: [216],
                    type: isLine ? 'line' : 'bar',
                    backgroundColor: '#d97706',
                    borderColor: '#d97706',
                    borderWidth: isLine ? 3 : 1,
                    borderRadius: isLine ? 0 : 6,
                    yAxisID: 'y',
                    pointRadius: isLine ? 6 : 0,
                    order: 4
                },
                {
                    label: 'EBITDA Margin (%)',
                    data: [13.16],
                    type: 'line',
                    backgroundColor: '#7c3aed',
                    borderColor: '#7c3aed',
                    borderWidth: 3,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#7c3aed',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    yAxisID: 'y1',
                    order: 1
                }
            ];
        }

        const singleMap = {
            revenue: { label: 'Gross Revenue (₹ Cr)', data: [2881], color: '#0284c7', bg: 'rgba(2, 132, 199, 0.15)', isPct: false },
            pbt:     { label: 'Profit Before Tax (₹ Cr)', data: [291], color: '#0d9488', bg: 'rgba(13, 148, 136, 0.15)', isPct: false },
            ebitda:  { label: 'EBITDA Margin (%)', data: [13.16], color: '#7c3aed', bg: 'rgba(124, 58, 237, 0.15)', isPct: true },
            pat:     { label: 'Profit After Tax (₹ Cr)', data: [216], color: '#d97706', bg: 'rgba(217, 119, 6, 0.15)', isPct: false }
        };
        const cfg = singleMap[metric] || singleMap.revenue;
        return [
            {
                label: cfg.label,
                data: cfg.data,
                type: isLine ? 'line' : 'bar',
                backgroundColor: isLine ? cfg.bg : cfg.color,
                borderColor: cfg.color,
                borderWidth: isLine ? 3 : 1,
                borderRadius: isLine ? 0 : 8,
                yAxisID: 'y',
                fill: isLine,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: cfg.color,
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }
        ];
    }

    function renderChart() {
        if (chartInstance) chartInstance.destroy();
        const isAll = currentMetric === 'all';
        const isPctOnly = currentMetric === 'ebitda';
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

        const scales = {
            x: {
                grid: { color: '#e2e8f0', drawBorder: false },
                ticks: { color: '#475569', font: { family: "'Plus Jakarta Sans', sans-serif", weight: '600', size: isMobile ? 10 : 12 } }
            },
            y: {
                type: 'linear',
                position: 'left',
                beginAtZero: true,
                grid: { color: '#e2e8f0', drawBorder: false },
                ticks: {
                    color: '#475569',
                    font: { family: "'Plus Jakarta Sans', sans-serif", size: isMobile ? 9.5 : 11 },
                    callback: val => isPctOnly ? `${val}%` : `₹${val} Cr`
                },
                title: {
                    display: !isMobile,
                    text: isPctOnly ? 'EBITDA Margin (%)' : 'Financial Value (₹ in Crores)',
                    color: '#475569',
                    font: { family: "'Plus Jakarta Sans', sans-serif", weight: '600', size: 12 }
                }
            }
        };

        if (isAll) {
            scales.y1 = {
                type: 'linear',
                position: 'right',
                beginAtZero: true,
                suggestedMax: 20,
                grid: { drawOnChartArea: false },
                ticks: {
                    color: '#7c3aed',
                    font: { family: "'Plus Jakarta Sans', sans-serif", size: isMobile ? 9.5 : 11, weight: '600' },
                    callback: val => `${val}%`
                },
                title: {
                    display: !isMobile,
                    text: 'EBITDA Margin (%)',
                    color: '#7c3aed',
                    font: { family: "'Plus Jakarta Sans', sans-serif", weight: '700', size: 12 }
                }
            };
        }

        chartInstance = new Chart(canvas.getContext('2d'), {
            type: currentType,
            data: { labels: years, datasets: getDatasets(currentMetric, currentType) },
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
                            padding: isMobile ? 8 : 16
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(15, 23, 42, 0.94)',
                        titleColor: '#ffffff',
                        bodyColor: '#e2e8f0',
                        padding: 12,
                        callbacks: {
                            label: (ctx) => {
                                const lbl = ctx.dataset.label || '';
                                const v = ctx.parsed.y;
                                return lbl.includes('%')
                                    ? `${lbl}: ${Number(v).toFixed(2)}%`
                                    : `${lbl}: ₹${Number(v).toLocaleString('en-IN')} Cr`;
                            }
                        }
                    }
                },
                scales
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

function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-card');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-card-question');
        if (!questionBtn) return;

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('active');
                    const otherBtn = other.querySelector('.faq-card-question');
                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                }
            });

            if (isActive) {
                item.classList.remove('active');
                questionBtn.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('active');
                questionBtn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}
