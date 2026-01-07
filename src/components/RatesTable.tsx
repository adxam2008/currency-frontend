'use client';

import { useEffect, useState } from 'react';
import { getExchangeRates, type ExchangeRate } from '@/lib/api';
import { RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import { format } from 'date-fns';

export default function RatesTable() {
  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [refreshing, setRefreshing] = useState(false);

  const fetchRates = async () => {
    try {
      setRefreshing(true);
      setError(null);
      const data = await getExchangeRates();
      setRates(data.rates);
      setLastUpdated(data.last_updated);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch exchange rates');
    } finally {
      setLoading(false);
      setTimeout(() => setRefreshing(false), 500);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-2xl p-8 animate-pulse">
        <div className="flex justify-center items-center py-20">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 absolute top-0"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 text-red-700 animate-bounce-in shadow-lg">
        <p className="font-semibold">⚠️ {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up hover:shadow-3xl transition-all duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 px-6 py-5 border-b-2 border-blue-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <TrendingUp className="text-blue-600" />
              Exchange Rates
            </h2>
            {lastUpdated && (
              <p className="text-sm text-gray-600 mt-2 flex items-center gap-1">
                🕐 Last updated: {format(new Date(lastUpdated), 'PPpp')}
              </p>
            )}
          </div>
          <button
            onClick={fetchRates}
            disabled={refreshing}
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
            <span className="font-semibold">Refresh</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Currency
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                Code
              </th>
              <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                Rate (UZS)
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {rates.map((rate, index) => (
              <tr 
                key={rate.id} 
                className="hover:bg-blue-50 transition-all duration-300 cursor-pointer transform hover:scale-[1.02] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl animate-bounce-in" style={{ animationDelay: `${index * 0.1}s` }}>
                      {rate.currency.symbol}
                    </div>
                    <span className="text-base font-semibold text-gray-900">
                      {rate.currency.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1.5 inline-flex text-sm font-bold rounded-full bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 shadow-sm">
                    {rate.currency.code}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span className="text-lg font-bold text-gray-900">
                      {parseFloat(rate.rate).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="text-sm font-semibold text-gray-500">UZS</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          📊 Data provided by ExchangeRate API
        </p>
      </div>
    </div>
  );
}