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

  // Optimization: Memoize aggregations, combine loops, and reuse Intl.DateTimeFormat
  const { areaLabels, areaData, monthLabels, monthData } = useMemo(() => {
    const aMap: Record<string, number> = {};
    const mMap: Record<string, number> = {};
    const formatter = new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' });

    for (let i = 0; i < kills.length; i++) {
      const k = kills[i];
      // Aggregation nach Gebiet
      aMap[k.area] = (aMap[k.area] || 0) + k.count;

      // Aggregation nach Monat
      const month = formatter.format(new Date(k.date));
      mMap[month] = (mMap[month] || 0) + k.count;
    }

    return {
      areaLabels: Object.keys(aMap),
      areaData: Object.values(aMap),
      monthLabels: Object.keys(mMap),
      monthData: Object.values(mMap)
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
