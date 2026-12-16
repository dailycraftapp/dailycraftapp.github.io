/**
 * DailyCraftApp - Shared Landing Page Enhancements
 * Lightweight progressive enhancement with zero dependencies.
 */
(function () {
    'use strict';

    // Ensure FAQ <details> elements are keyboard-accessible and trackable if needed
    document.addEventListener('DOMContentLoaded', function () {
        var faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(function (item) {
            item.addEventListener('toggle', function () {
                if (item.open) {
                    item.setAttribute('data-expanded', 'true');
                } else {
                    item.removeAttribute('data-expanded');
                }
            });
        });
    });
})();
