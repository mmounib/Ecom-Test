'use client';
import React from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchCarts } from '@/lib/api';
/**
 * TODO:
 * - Lister les carts DummyJSON (GET /carts?limit=&skip=) comme "orders" readonly
 * - (Bonus) Ajouter une seconde section "Local Orders" (créées après un checkout simulé)
 * - Filtre temporel 7j / 30j / all (au moins sur les locales)
 */
export default function Orders() {
  const [page, setPage] = React.useState(1);
  const limit = 5;
  const skip = (page - 1) * limit;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['carts', { limit, skip }],
    queryFn: () => fetchCarts(limit, skip),
    placeholderData: keepPreviousData,
  });

  const total = data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / limit));
  const canPrev = page > 1;
  const canNext = page < pageCount;

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-3">Orders (DummyJSON carts)</h2>
      {isLoading ? (
        <div className="skeleton h-20 w-full" />
      ) : isError ? (
        <div className="text-red-600 text-sm">Erreur de chargement.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-gray-200 dark:border-gray-800">
                <th className="py-2 pr-3">ID</th>
                <th className="py-2 pr-3">User</th>
                <th className="py-2 pr-3">Total produits</th>
                <th className="py-2 pr-3">Total $</th>
              </tr>
            </thead>
            <tbody>
              {data?.carts?.map((c: any) => (
                <tr key={c.id} className="border-b border-gray-100 dark:border-gray-900">
                  <td className="py-2 pr-3">{c.id}</td>
                  <td className="py-2 pr-3">{c.userId}</td>
                  <td className="py-2 pr-3">{c.totalProducts}</td>
                  <td className="py-2 pr-3 font-medium">${c.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
