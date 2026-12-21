export function Segments({
  id,
  label,
  value,
  options,
  onSelect,
}: {
  id: string;
  label: string;
  value: string;
  options: [string, string, string?][];
  onSelect: (value: string) => void;
}) {
  const index = options.findIndex(([key]) => key === value);
  return (
    <fieldset
      className={`seg live hasthumb${id === 'hbMode' ? ' modes' : ''}`}
      style={{ border: 0 }}
      aria-label={label}
      id={id}
      data-for={id}
    >
      <i
        className="thumb"
        aria-hidden="true"
        style={{
          width: `calc((100% - 2px) / ${options.length} - 2px)`,
          transform: `translateX(calc(${index * 100}% + ${2 + index * 2}px))`,
        }}
      />
      {options.map(([key, text, description]) => (
        <button
          key={key}
          type="button"
          data-val={key}
          aria-label={description}
          aria-pressed={key === value}
          onClick={() => onSelect(key)}
        >
          {text}
        </button>
      ))}
    </fieldset>
  );
}
