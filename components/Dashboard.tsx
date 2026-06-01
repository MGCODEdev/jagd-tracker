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

// ⚡ Bolt: Initialize Intl.DateTimeFormat once outside the component to avoid
// the overhead of instantiating it for every record and on every render.
// Using 'undefined' as the locale falls back to the system's default, avoiding
// the 'default' string which is not a valid BCP 47 language tag.
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  year: 'numeric'
});

export default function Dashboard() {
  const [kills, setKills] = useState<Kill[]>([]);

  useEffect(() => {
    fetch('/api/kills')
      .then(res => res.json())
      .then(data => setKills(data));
  }, []);

  // ⚡ Bolt: Memoize the data aggregation and merge loops.
  // This minimizes computational overhead by iterating over the kills array only once
  // and preventing recalculation on every render unless 'kills' changes.
  const chartData = useMemo(() => {
    const areaMap: Record<string, number> = {};
    const monthMap: Record<string, number> = {};

    kills.forEach(k => {
      // Aggregate by area
      areaMap[k.area] = (areaMap[k.area] || 0) + k.count;

      // Aggregate by month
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
          <Chart type="pie" data={{ labels: chartData.areaLabels, datasets: [{ data: chartData.areaData }] }} />
        </div>
        <div className="bg-darkgreen p-4 rounded">
          <h3 className="mb-2">Monatliche Abschüsse</h3>
          <Chart type="bar" data={{ labels: chartData.monthLabels, datasets: [{ data: chartData.monthData }] }} />
        </div>
      </div>
      <a
        href="/api/export"
        className="inline-block mt-6 px-4 py-2 bg-lightgreen rounded hover:bg-green-600"
      >Daten als Excel exportieren</a>
    </div>
  );
}
