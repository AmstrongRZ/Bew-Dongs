import { useNavigate } from "react-router-dom";

export default function ClassCard({ classData }) {
  const navigate = useNavigate();
  const { id, image, title, subtitle, date, categories } = classData;

  const handleSelect = () => {
    navigate(`/pilih-kelas/${id}`);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-[262px] rounded-card bg-white p-4 shadow-card">
      <div className="relative w-full aspect-[230/239] overflow-hidden rounded-thumb">
        <img
          src={image}
          alt={`${title} ${subtitle}`}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-brand-dark">
          {date.split(",")[0]}
        </span>
      </div>

      <div className="flex w-full flex-col gap-2 text-left">
        <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
          {date}
        </p>
        <h3 className="font-semibold leading-tight text-brand-dark">
          <span className="block text-lg">{title}</span>
          <span className="block text-xs font-medium uppercase tracking-wide text-neutral-500">
            {subtitle}
          </span>
        </h3>

        <ul className="mt-1 grid grid-cols-2 gap-1.5">
          {categories.slice(0, 2).map((cat) => (
            <li
              key={cat.name}
              className="rounded-md border border-neutral-200 px-1.5 py-1 text-center"
              title={cat.name}
            >
              <p className="truncate text-[10px] font-medium text-neutral-700">
                {cat.name}
              </p>
              <p className="text-[11px] font-semibold text-brand-dark">
                {cat.price}
              </p>
            </li>
          ))}
        </ul>
        {categories.length > 2 && (
          <p className="text-[10px] text-neutral-400">
            +{categories.length - 2} more categor
            {categories.length - 2 === 1 ? "y" : "ies"}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={handleSelect}
        className="w-full rounded-thumb bg-brand-dark px-3.5 py-3.5 text-center text-base font-normal text-white transition-colors hover:bg-[#013b30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
      >
        Pilih Kelas Ini
      </button>
    </div>
  );
}
