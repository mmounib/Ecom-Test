'use client';
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '@/lib/api';
/**
 * TODO:
 * - KPI 1: Nombre d'utilisateurs (GET /users?limit=&skip=)
 * - KPI 2: Orders 7j (local)
 * - KPI 3: Revenue 7j (local)
 * - Mini chart (Recharts ou canvas) sur 7 jours
 */
export default function Metrics() {
  const { data: users, isLoading: usersLoading, isError: usersError } = useQuery({
    queryKey: ['users', { limit: 1, skip: 0 }],
    queryFn: () => fetchUsers(1, 0),
  });

  // Données locales simulées sur 7 jours
  const last7Days = React.useMemo(() => {
    const days: { date: string; orders: number; revenue: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayKey = d.toISOString().slice(0, 10);
      const orders = Math.floor(5 + Math.random() * 20);
      const revenue = Math.round(orders * (20 + Math.random() * 80));
      days.push({ date: dayKey, orders, revenue });
    }
    return days;
  }, []);

  const kpiOrders7d = last7Days.reduce((s, x) => s + x.orders, 0);
  const kpiRevenue7d = last7Days.reduce((s, x) => s + x.revenue, 0);

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card">
        <div className="text-sm text-gray-600">Utilisateurs</div>
        <div className="text-2xl font-semibold">
          {usersLoading ? '…' : usersError ? '—' : users?.total ?? '—'}
        </div>
      </div>
      <div className="card">
        <div className="text-sm text-gray-600">Orders 7j (local)</div>
        <div className="text-2xl font-semibold">{kpiOrders7d}</div>
      </div>
      <div className="card">
        <div className="text-sm text-gray-600">Revenu 7j (local)</div>
        <div className="text-2xl font-semibold">${kpiRevenue7d}</div>
      </div>
      <div className="card md:col-span-3">
        <div className="text-sm text-gray-600">Évolution 7 jours</div>
        <div className="mt-2">
          <svg viewBox="0 0 200 60" className="w-full h-24">
            <polyline
              fill="none"
              stroke="currentColor"
              className="opacity-60"
              strokeWidth="2"
              points={last7Days
                .map((d, idx) => {
                  const x = (idx / 6) * 200;
                  const maxRev = Math.max(...last7Days.map((x) => x.revenue)) || 1;
                  const y = 60 - (d.revenue / maxRev) * 50 - 5;
                  return `${x},${y}`;
                })
                .join(' ')}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
