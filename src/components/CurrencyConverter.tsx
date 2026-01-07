'use client';

import { useState, useEffect } from 'react';
import { getCurrencies, convertCurrency, type Currency } from '@/lib/api';
import { ArrowRightLeft, Calculator, Sparkles } from 'lucide-react';

export default function CurrencyConverter() {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('UZS');
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const fetchCurrencies = async () => {
      try {
        const data = await getCurrencies();
        const uzs: Currency = {
          id: 0,
          code: 'UZS',
          name: 'Uzbek Som',
          symbol: "so'm",
          is_active: true,
          created_at: '',
          updated_at: '',
        };
        setCurrencies([uzs, ...data]);
      } catch (err) {
        console.error('Failed to fetch currencies:', err);
      }
    };
    fetchCurrencies();
  }, []);

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setShowResult(false);
      
      const data = await convertCurrency({
        amount: parseFloat(amount),
        from_currency: fromCurrency,
        to_currency: toCurrency,
      });
      
      setResult(parseFloat(data.result).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }));
      
      setTimeout(() => setShowResult(true), 100);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Conversion failed');
      setResult('');
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult('');
    setShowResult(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up hover:shadow-3xl transition-all duration-300" style={{ animationDelay: '0.2s' }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-100 px-6 py-5 border-b-2 border-green-200">
        <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
          <Calculator className="text-green-600" />
          Currency Converter
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleConvert} className="p-6 space-y-5">
        {/* Amount */}
        <div className="animate-fade-in">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            💰 Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            min="0"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-lg font-semibold"
            placeholder="Enter amount"
          />
        </div>

        {/* From Currency */}
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            📤 From
          </label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-base font-medium bg-white cursor-pointer hover:border-blue-400"
          >
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.symbol} {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center animate-bounce-in" style={{ animationDelay: '0.2s' }}>
          <button
            type="button"
            onClick={swapCurrencies}
            className="p-3 rounded-full bg-gradient-to-r from-blue-100 to-blue-200 hover:from-blue-200 hover:to-blue-300 transition-all duration-300 shadow-md hover:shadow-lg transform hover:rotate-180 hover:scale-110"
          >
            <ArrowRightLeft className="text-blue-700" size={24} />
          </button>
        </div>

        {/* To Currency */}
        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            📥 To
          </label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all duration-300 text-base font-medium bg-white cursor-pointer hover:border-blue-400"
          >
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.symbol} {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg flex items-center justify-center gap-2 animate-fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              Converting...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Convert Now
            </>
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="mx-6 mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl text-red-700 text-sm font-semibold animate-bounce-in">
          ⚠️ {error}
        </div>
      )}

      {/* Result */}
      {result && showResult && (
        <div className="mx-6 mb-6 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl shadow-lg animate-bounce-in">
          <p className="text-sm text-gray-600 mb-2 font-semibold">✨ Result:</p>
          <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
            {result} {toCurrency}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {amount} {fromCurrency} = {result} {toCurrency}
          </p>
        </div>
      )}
    </div>
  );
}