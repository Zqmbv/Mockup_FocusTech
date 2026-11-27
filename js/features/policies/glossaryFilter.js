/* real-time Search Filter for Glossary Sidebar */
const searchInput = document.getElementById('glossary-search');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const glossaryItems = document.querySelectorAll('#glossary-list > details, #glossary-list > li');

        glossaryItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(term)) {
                item.style.display = '';
                if (term.length > 1 && item.tagName === 'DETAILS') {
                    item.open = true;
                }
            } else {
                item.style.display = 'none';
            }
        });
    });
}
