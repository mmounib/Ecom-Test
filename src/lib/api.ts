/**
 * API client (DummyJSON) — *AUCUNE logique implémentée*.
 * Implémentez les fonctions en suivant le contrat du README.
 */
const BASE = process.env.NEXT_PUBLIC_API_BASE || "https://dummyjson.com";
export type ProductsResponse = { products: any[]; total: number; skip: number; limit: number };
export type CartsResponse = { carts: any[]; total: number; skip: number; limit: number };
export type UsersResponse = { users: any[]; total: number; skip: number; limit: number };

/** TODO: implémentez fetchProducts(limit, skip) */
export async function fetchProducts(limit=12, skip=0): Promise<ProductsResponse> {
  const url = `${BASE}/products?limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(skip)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`fetchProducts failed: ${res.status}`);
  const data = (await res.json()) as ProductsResponse;
  return data;
}

/** TODO: implémentez searchProducts(query, limit, skip) */
export async function searchProducts(query:string, limit=12, skip=0): Promise<ProductsResponse> {
  const url = `${BASE}/products/search?q=${encodeURIComponent(query)}&limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(skip)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`searchProducts failed: ${res.status}`);
  const data = (await res.json()) as ProductsResponse;
  return data;
}

/** TODO: implémentez fetchCategories() */
export async function fetchCategories(): Promise<string[]> {
  const url = `${BASE}/products/categories`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`fetchCategories failed: ${res.status}`);
  const data = (await res.json()) as string[];
  return data;
}

/** TODO: implémentez fetchProductsByCategory(category, limit, skip) */
export async function fetchProductsByCategory(category:string, limit=12, skip=0): Promise<ProductsResponse> {
  const url = `${BASE}/products/category/${encodeURIComponent(category)}?limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(skip)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`fetchProductsByCategory failed: ${res.status}`);
  const data = (await res.json()) as ProductsResponse;
  return data;
}

/** TODO: implémentez fetchCarts(limit, skip) */
export async function fetchCarts(limit=5, skip=0): Promise<CartsResponse> {
  const url = `${BASE}/carts?limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(skip)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`fetchCarts failed: ${res.status}`);
  const data = (await res.json()) as CartsResponse;
  return data;
}

/** TODO: implémentez fetchUsers(limit, skip) */
export async function fetchUsers(limit=10, skip=0): Promise<UsersResponse> {
  const url = `${BASE}/users?limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(skip)}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`fetchUsers failed: ${res.status}`);
  const data = (await res.json()) as UsersResponse;
  return data;
}
