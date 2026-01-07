import RatesTable from '@/components/RatesTable';
import CurrencyConverter from '@/components/CurrencyConverter';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Rates Table - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <RatesTable />
          </div>
          
          {/* Currency Converter - Takes 1 column */}
          <div>
            <CurrencyConverter />
          </div>
        </div>
      </div>
    </main>
  );
}