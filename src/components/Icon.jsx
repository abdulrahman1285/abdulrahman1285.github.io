// أيقونات خطية بسيطة
const paths = {
  store: ['M4 10v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9', 'M3 9l1.6-5h14.8L21 9a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Z', 'M9 20v-5h6v5'],
  web: ['M3 5h18v14H3Z', 'M3 9h18', 'M6 7h.01M9 7h.01', 'M7 13h6M7 16h10'],
  code: ['M8 7l-5 5 5 5', 'M16 7l5 5-5 5', 'M14 4l-4 16'],
  braces: ['M9 4C6 4 7 8 6 10.500L4 12l2 1.500C7 16 6 20 9 20', 'M15 4c3 0 2 4 3 6.500L20 12l-2 1.500C17 16 18 20 15 20'],
  sum: ['M17 5H6l7 7-7 7h11'],
  cart: ['M3 4h2l2.5 11h10L20 7H6', 'M9 20h.01M17 20h.01'],
  card: ['M3 6h18v12H3Z', 'M3 10h18', 'M7 15h4'],
  truck: ['M3 6h11v10H3Z', 'M14 10h4l3 3v3h-7', 'M7 19h.01M17 19h.01'],
  search: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z', 'M16 16l5 5'],
  bolt: ['M13 3L5 14h6l-1 7 8-11h-6Z'],
  shoe: ['M3 8l5 1 3 4 8 2a2 2 0 0 1 2 2v1H3Z'],
  headphones: ['M4 17v-5a8 8 0 0 1 16 0v5', 'M4 14h3v6H4ZM17 14h3v6h-3Z'],
  watch: ['M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z', 'M9 8l1-5h4l1 5M9 16l1 5h4l1-5', 'M12 10v2l1 1'],
  bag: ['M5 8h14l1 12H4Z', 'M9 10V7a3 3 0 0 1 6 0v3'],
  lock: ['M6 11h12v9H6Z', 'M9 11V8a3 3 0 0 1 6 0v3'],
  plus: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 8v8M8 12h8'],
};

export default function Icon({ name }) {
  return (
    <svg className="line-icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name].map((d) => <path key={d} d={d} pathLength="1" />)}
    </svg>
  );
}
