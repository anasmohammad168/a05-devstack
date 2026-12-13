import type { TechType } from "../../Types/Techtypes";

type TechCardProps = TechType & {
  selected?: boolean;
  onToggle?: () => void;
};

const TechCard = ({
  name,
  description,
  category,
  level,
  rating,
  icon: Icon,
  popular = false,
  selected = false,
  onToggle,
}: TechCardProps) => {
  return (
    <div
      className={`w-full rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
        selected ? "border-pink-500 ring-2 ring-pink-100" : "border-gray-200"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-3xl text-sky-500">
          <Icon />
        </div>
        {popular && (
          <span className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700">
            Popular
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">{name}</h3>
      <p className="mt-1 text-sm leading-relaxed text-gray-500">{description}</p>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="rounded-md bg-blue-50 px-2 py-1 font-medium text-blue-600">
          {category}
        </span>
        <span className="rounded-md bg-gray-100 px-2 py-1 font-medium text-gray-600">
          {level}
        </span>
        <span className="ml-auto font-semibold text-gray-800">
          <span className="text-amber-400">★</span> {rating}
        </span>
      </div>

      <button
        onClick={onToggle}
        className={`mt-5 w-full rounded-lg py-2.5 text-sm font-semibold transition ${
          selected
            ? "bg-linear-to-r from-orange-500 to-pink-500 text-white hover:opacity-90"
            : "bg-slate-900 text-white hover:bg-slate-700"
        }`}
      >
        {selected ? "Added ✓ (Remove)" : "Add to Stack"}
      </button>
    </div>
  );
};

export default TechCard;