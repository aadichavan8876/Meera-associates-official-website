/**
 * RAPIDO - ROPPEN TRANSPORTATION SERVICES PRIVATE LIMITED (rapido) - INTERACTIVE SCRIPT
 * Handles interactive FAQ accordion & clipboard ISIN copying.
 */

document.addEventListener('DOMContentLoaded', () => {
    initIsinCopyFeature();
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
