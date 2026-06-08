type TickerProps = {
  items: string[];
};

export function Ticker({ items }: TickerProps) {
  const loop = [...items, ...items, ...items];

  return (
    <div className="ticker" aria-label="Drop updates">
      <div className="ticker__track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
