import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface Currency {
  id: number;
  code: string;
  name: string;
  symbol: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ExchangeRate {
  id: number;
  currency: Currency;
  base_currency: string;
  rate: string;
  timestamp: string;
  source: string;
}

export interface RatesResponse {
  base_currency: string;
  last_updated: string;
  rates: ExchangeRate[];
}

export interface ConvertRequest {
  amount: number;
  from_currency: string;
  to_currency: string;
}

export interface ConvertResponse {
  amount: number;
  from_currency: string;
  to_currency: string;
  rate: string;
  result: string;
  timestamp: string;
}

// API Functions
export const getCurrencies = async (): Promise<Currency[]> => {
  const response = await api.get('/currencies/');
  return response.data.results || response.data;
};

export const getExchangeRates = async (): Promise<RatesResponse> => {
  const response = await api.get('/rates/');
  return response.data;
};

export const convertCurrency = async (data: ConvertRequest): Promise<ConvertResponse> => {
  const response = await api.post('/convert/', data);
  return response.data;
};

export default api;