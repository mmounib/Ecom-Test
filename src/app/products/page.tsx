'use client';
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchCategories, fetchProducts, searchProducts, fetchProductsByCategory } from '@/lib/api';
/**
 * TODO:
 * - Brancher React Query aux endpoints DummyJSON
 *   - /products?limit=&skip=
 *   - /products/search?q=&limit=&skip=
 *   - /products/categories
 *   - /products/category/{category}?limit=&skip=
 * - Recherche (avec debounce)
 * - Filtres catégories
 * - Pagination (pageCount calculé depuis total/limit)
 * - États UI: loading skeleton, erreur, empty
 * - (Bonus) bouton "Ajouter au panier" (state local de votre choix)
 */
export default function Products() {
  const [query, setQuery] = React.useState('');
  const [debounced, setDebounced] = React.useState('');
  const [category, setCategory] = React.useState<string | undefined>(undefined);
  const [page, setPage] = React.useState(1);
  const limit = 12;

  React.useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 400);
    return () => clearTimeout(id);
  }, [query]);

  React.useEffect(() => {
    setPage(1);
  }, [debounced, category]);

  const skip = (page - 1) * limit;

  const { data: categoriesData, isLoading: loadingCategories, isError: categoriesError } = useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });

  const productsQuery = useQuery({
    queryKey: ['products', { q: debounced || '', category: category || '', limit, skip }],
    queryFn: async () => {
      if (category && category !== 'all') return fetchProductsByCategory(category, limit, skip);
      if (debounced) return searchProducts(debounced, limit, skip);
      return fetchProducts(limit, skip);
    },
    keepPreviousData: true,
  });

  const total = productsQuery.data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / limit));
  const canPrev = page > 1;
  const canNext = page < pageCount;

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-3">Produits</h2>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          className="input"
          placeholder="Recherche…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Rechercher des produits"
        />
        <select
          className="input max-w-xs"
          value={category ?? 'all'}
          onChange={(e) => setCategory(e.target.value === 'all' ? undefined : e.target.value)}
          aria-label="Filtrer par catégorie"
        >
          <option value="all">Toutes catégories</option>
          {loadingCategories && <option>Chargement…</option>}
          {categoriesError && <option>Erreur</option>}
          {Array.isArray(categoriesData) && categoriesData.map((c: any) => {
            const value = typeof c === 'string' ? c : (c?.slug ?? String(c));
            const label = typeof c === 'string' ? c : (c?.name ?? c?.slug ?? String(c));
            return (
              <option key={value} value={value}>{label}</option>
            );
          })}
        </select>
      </div>

      {productsQuery.isLoading ? (
        <div className="skeleton h-24 w-full mb-3" />
      ) : productsQuery.isError ? (
        <div className="text-red-600 text-sm">Erreur de chargement.</div>
      ) : (productsQuery.data?.products?.length ?? 0) === 0 ? (
        <div className="text-sm opacity-70">Aucun produit trouvé.</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {productsQuery.data!.products.map((p: any) => (
            <div key={p.id} className="border rounded p-3">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm opacity-70">{p.brand}</div>
              <div className="mt-2 font-semibold">${p.price}</div>
              <button className="btn btn-primary mt-3" aria-label={`Ajouter ${p.title} au panier`}>
                Ajouter au panier
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 mt-4">
        <button className="btn" disabled={!canPrev} onClick={() => canPrev && setPage((p) => p - 1)}>Préc.</button>
        <div className="text-sm">Page {page} / {pageCount}</div>
        <button className="btn" disabled={!canNext} onClick={() => canNext && setPage((p) => p + 1)}>Suiv.</button>
      </div>
    </div>
  );
}
