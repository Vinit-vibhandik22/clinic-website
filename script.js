/**
 * Main JavaScript File for Paws 4Ever Clinic
 * Includes UI Interactivity and Footer Utilities
 */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Update Current Year in Footer Automatically
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    // 2. FAQ Accordion Logic with Smooth Expansion
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');

        questionBtn.addEventListener('click', () => {
            // Check if this item is currently open
            const isOpen = item.classList.contains('active');

            // Find all other items and close them (for a strict accordion effect)
            faqItems.forEach(otherItem => {
                if (otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) {
                        otherAnswer.style.maxHeight = null;
                    }
                }
            });

            // Toggle the clicked item specifically
            if (!isOpen) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                if (answer) {
                    // Set max-height via JS to allow CSS transition to calculate properly
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            }
        });
    });

});
