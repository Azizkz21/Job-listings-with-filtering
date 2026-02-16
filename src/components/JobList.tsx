import { addFilter, selectFilters } from "../features/filters/filtersSlice";
import { selectVisiblePositions } from "../features/positions/positionsSlice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import JobPosition from "./JobPosition";

export default function JobList() {
  const dispatch = useAppDispatch();
  const currentFilters = useAppSelector(selectFilters);
  const positions = useAppSelector((state) =>
    selectVisiblePositions(state, currentFilters),
  );

  const handleAddFilter = (filter: string) => {
    dispatch(addFilter(filter));
  };
  return (
    <ul className="flex flex-col gap-10 mt-12 mb-24 sm:gap-6">
      {positions.map((item) => (
        <JobPosition key={item.id} {...item} handleAddFilter={handleAddFilter}/>
      ))}
    </ul>
  );
}
