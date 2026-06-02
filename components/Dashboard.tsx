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

  // Optimization: Single pass aggregation and memoized calculation
  // We use `undefined` for locale instead of 'default' to prevent Intl crash,
  // cache the DateTimeFormat instance to prevent recreating it in the loop,
  // and wrap the computation in useMemo to prevent running on every render.
  const { areaLabels, areaData, monthLabels, monthData } = useMemo(() => {
    const areaMap: Record<string, number> = {};
    const monthMap: Record<string, number> = {};

    // Cache format instance for better performance in the loop
    const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', year: 'numeric' });

    kills.forEach(k => {
      // Aggregation by area
      areaMap[k.area] = (areaMap[k.area] || 0) + k.count;

      // Aggregation by month
      const dateObj = new Date(k.date);
      // Valid fallback for invalid dates
      const month = isNaN(dateObj.getTime()) ? 'Unknown' : dateFormatter.format(dateObj);
      monthMap[month] = (monthMap[month] || 0) + k.count;
    });

    return {
      areaLabels: Object.keys(areaMap),
      areaData: Object.values(areaMap),
      monthLabels: Object.keys(monthMap),
      monthData: Object.values(monthMap)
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
