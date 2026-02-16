import {
  clearFilters,
  removeFilter,
  selectFilters,
} from "../features/filters/filtersSlice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";

export default function FilterPanel() {
  const dispatch = useAppDispatch();
  const currentFilters = useAppSelector(selectFilters);
  if (currentFilters.length === 0) return null;
  return (
    <div className="relative flex items-center justify-between w-full max-w-5xl gap-2 p-6 mx-auto bg-white rounded-md mt-minus32 shadow-card">
      <div className="flex flex-wrap gap-2">
        {currentFilters.map((filter) => (
          <div
            className="flex items-center gap-2 text-xs font-bold transition rounded-sm cursor-pointer group min-h-7 bg-grey200 text-primary"
            key={filter}
          >
            <span className="pl-2">{filter}</span>
            <button
              onClick={() => dispatch(removeFilter(filter))}
              className="flex items-center justify-center w-full h-full px-2 transition bg-primary hover:bg-grey900"
            >
              <img
                src="/images/icon-remove.svg"
                loading="lazy"
                alt="remove"
              />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={() => dispatch(clearFilters())}
        className="transition cursor-pointer text-grey800 hover:text-primary"
      >
        Clear
      </button>
    </div>
  );
}
