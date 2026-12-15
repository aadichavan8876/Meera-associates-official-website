/**
 * INDIAN GAS EXCHANGE LIMITED (igx) - INTERACTIVE SCRIPT
 * Handles Chart.js financial visualization, FAQ accordion & clipboard ISIN copying.
 */

document.addEventListener('DOMContentLoaded', () => {
    initIsinCopyFeature();
    initIgxFinancialChart();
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

function initIgxFinancialChart() {
    if (typeof window.initFinancialChart !== 'function') return;

    window.initFinancialChart({
        containerId: 'igx-financial-chart-container',
        canvasId: 'igxFinancialChart',
        years: ['FY 2023-24', 'FY 2024-25', 'FY 2025-26'],
        revenue: [34.85, 48.80, 61.00],
        ebitda: [null, 46.20, null],
        pat: [23.05, 30.79, 42.02],
        eps: [null, null, null],
        revenueLabel: 'Total Income / Revenue',
        secondMetricLabel: 'EBITDA',
        secondMetricUnit: '₹ Cr',
        title: 'Indian Gas Exchange (IGX) Financial Performance (FY 2023-24 to FY 2025-26)'
    });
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
