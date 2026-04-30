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

// ⚡ Bolt Performance Optimization:
// Memoize the Intl.DateTimeFormat instance to avoid recreating it
// inside the aggregation loop, which has significant CPU overhead.
// Also use `undefined` instead of 'default' to avoid BCP 47 crashes.
const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' });

export default function Dashboard() {
  const [kills, setKills] = useState<Kill[]>([]);

  useEffect(() => {
    fetch('/api/kills')
      .then(res => res.json())
      .then(data => setKills(data));
  }, []);

  // ⚡ Bolt Performance Optimization:
  // 1. Wrap expensive aggregations in useMemo to prevent re-calculating on every render.
  // 2. Merge area and month aggregations into a single loop (O(n) instead of O(2n)).
  const { areaLabels, areaData, monthLabels, monthData } = useMemo(() => {
    const areaMap: Record<string, number> = {};
    const monthMap: Record<string, number> = {};

    kills.forEach((k: Kill) => {
      // Aggregation nach Gebiet
      areaMap[k.area] = (areaMap[k.area] || 0) + k.count;

      // Aggregation nach Monat
      const month = dateFormatter.format(new Date(k.date));
      monthMap[month] = (monthMap[month] || 0) + k.count;
    });

    return {
      areaLabels: Object.keys(areaMap),
      areaData: Object.values(areaMap),
      monthLabels: Object.keys(monthMap),
      monthData: Object.values(monthMap),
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
