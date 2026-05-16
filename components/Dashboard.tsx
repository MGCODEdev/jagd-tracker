import { useEffect, useState, useMemo } from 'react';
import { Chart } from 'react-chartjs-2';
import 'chart.js/auto';

interface Kill {
  date: string;
  count: number;
  shooter: string;
  weight: number;
  area: string;
}

export default function Dashboard() {
  const [kills, setKills] = useState<Kill[]>([]);

  useEffect(() => {
    fetch('/api/kills')
      .then(res => res.json())
      .then(data => setKills(data));
  }, []);

  // Memoize aggregation to avoid expensive date formatting and loop iterations on re-renders.
  // Also merges two loops into a single pass and optimizes Date formatting by creating
  // the Intl.DateTimeFormat instance outside the loop to avoid recreation overhead.
  const { areaLabels, areaData, monthLabels, monthData } = useMemo(() => {
    const aMap: Record<string, number> = {};
    const mMap: Record<string, number> = {};
    const formatter = new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' });

    for (const k of kills) {
      aMap[k.area] = (aMap[k.area] || 0) + k.count;

      const month = formatter.format(new Date(k.date));
      mMap[month] = (mMap[month] || 0) + k.count;
    }

    return {
      areaLabels: Object.keys(aMap),
      areaData: Object.values(aMap),
      monthLabels: Object.keys(mMap),
      monthData: Object.values(mMap),
    };
  }, [kills]);

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl mb-4">Berichte</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-darkgreen p-4 rounded">
          <h3 className="mb-2">Abschüsse nach Gebiet</h3>
          <Chart type="pie" data={{ labels: areaLabels, datasets: [{ data: areaData }] }} />
        </div>
        <div className="bg-darkgreen p-4 rounded">
          <h3 className="mb-2">Monatliche Abschüsse</h3>
          <Chart type="bar" data={{ labels: monthLabels, datasets: [{ data: monthData }] }} />
        </div>
      </div>
      <a
        href="/api/export"
        className="inline-block mt-6 px-4 py-2 bg-lightgreen rounded hover:bg-green-600"
      >Daten als Excel exportieren</a>
    </div>
  );
}
