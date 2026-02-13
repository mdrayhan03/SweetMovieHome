const FilterBar = ({ onSelect, activeLetter }: { onSelect: (l: string) => void, activeLetter: string }) => {
  const alphabet = ["All", ..."0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

  return (
    <div className="d-flex flex-wrap justify-content-center gap-2 mb-4 w-50">
      {alphabet.map((letter) => (
        <button
          key={letter}
          onClick={() => onSelect(letter)}
          className={`btn btn-sm ${
            activeLetter === letter ? "btn-primary" : "btn-outline-secondary text-white"
          }`}
          style={{ minWidth: "40px" }}
        >
          {letter}
        </button>
      ))}
    </div>
  );
};

export default FilterBar