type KeyValuePair = {
  key: string;
  value: string;
};

type KeyValueInputProps = {
  value?: KeyValuePair[];
  onChange: (value: KeyValuePair[]) => void;
};

export default function KeyValueInput({
  value = [],
  onChange,
}: KeyValueInputProps) {
  return (
    <div>
      {value.map((pair, index) => (
        <div key={index}>
          <input
            placeholder="key"
            value={pair.key}
            onChange={(e) => {
              const copy = [...value];
              copy[index] = {
                ...copy[index],
                key: e.target.value,
              };
              onChange(copy);
            }}
          />
          <input
            placeholder="value"
            value={pair.value}
            onChange={(e) => {
              const copy = [...value];
              copy[index] = {
                ...copy[index],
                value: e.target.value,
              };
              onChange(copy);
            }}
          />
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...value, { key: "", value: "" }])}
      >
        + Add
      </button>
    </div>
  );
}
