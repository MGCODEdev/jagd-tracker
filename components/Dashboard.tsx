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

  // Aggregation nach Gebiet
  const areaMap: Record<string, number> = {};
  kills.forEach(k => { areaMap[k.area] = (areaMap[k.area] || 0) + k.count; });
  const areaLabels = Object.keys(areaMap);
  const areaData = Object.values(areaMap);

  // Aggregation nach Monat
  // ⚡ Bolt Performance: Use memoized Intl.DateTimeFormat to avoid CPU overhead from repeated toLocaleString calls
  const monthFormatter = useMemo(() => new Intl.DateTimeFormat('default', { month: 'short', year: 'numeric' }), []);

  const monthMap: Record<string, number> = {};
  kills.forEach(k => {
    const month = monthFormatter.format(new Date(k.date));
    monthMap[month] = (monthMap[month] || 0) + k.count;
  });
  const monthLabels = Object.keys(monthMap);
  const monthData = Object.values(monthMap);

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
	