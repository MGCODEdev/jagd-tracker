const kills = Array(10000).fill({ date: '2023-10-01T10:00:00Z', count: 1 });

console.time('toLocaleString');
kills.forEach(k => {
  new Date(k.date).toLocaleString('default', { month: 'short', year: 'numeric' });
});
console.timeEnd('toLocaleString');

console.time('Intl');
const formatter = new Intl.DateTimeFormat('default', { month: 'short', year: 'numeric' });
kills.forEach(k => {
  formatter.format(new Date(k.date));
});
console.timeEnd('Intl');
