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

  // Use useMemo to avoid recreating formatter on every loop iteration, also using `undefined` locale
  const dateFormatter = useMemo(() => new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' }), []);

  // One pass over the data for all aggregations
  const { areaMap, monthMap } = useMemo(() => {
    const areas: Record<string, number> = {};
    const months: Record<string, number> = {};

    kills.forEach(k => {
      // Aggregation nach Gebiet
      areas[k.area] = (areas[k.area] || 0) + k.count;

      // Aggregation nach Monat
      const month = dateFormatter.format(new Date(k.date));
      months[month] = (months[month] || 0) + k.count;
    });

    return { areaMap: areas, monthMap: months };
  }, [kills, dateFormatter]);

  const areaLabels = Object.keys(areaMap);
  const areaData = Object.values(areaMap);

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
  );
}
