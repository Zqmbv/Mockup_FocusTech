/**
 * Operaciones puras sobre el catálogo (sin DOM ni estado).
 */

/**
 * Filtra por categoría y por texto (título, categoría o especificaciones).
 */
export function filterProducts(products, activeCategory, searchQuery) {
    return products.filter(product => {
        const matchesCat = (activeCategory === 'Todos') || (product.category === activeCategory);
        const q = searchQuery.toLowerCase();
        const matchesSearch = !q ||
            product.title.toLowerCase().includes(q) ||
            product.category.toLowerCase().includes(q) ||
            product.specs.some(s => s.toLowerCase().includes(q));
        return matchesCat && matchesSearch;
    });
}

/**
 * Ordena por precio. 'popular' conserva el orden original de la base de datos.
 */
export function applySort(products, currentSort) {
    if (currentSort === 'low') {
        return [...products].sort((a, b) => a.price - b.price);
    } else if (currentSort === 'high') {
        return [...products].sort((a, b) => b.price - a.price);
    }
    return products;
}

export function countByCategory(products, category) {
    return products.filter(p => p.category === category).length;
}
