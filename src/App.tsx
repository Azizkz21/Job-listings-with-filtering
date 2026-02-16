import Layout from "./layout/Layout";

import { useAppDispatch } from "./hooks/hooks";
import { useEffect } from "react";
import { addPositions } from "./features/positions/positionsSlice";
import data from "./mock/data.json";
import JobList from "./components/JobList";
import FilterPanel from "./components/FilterPanel";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(addPositions(data));
  }, [dispatch]);
  return (
    <Layout>
      <FilterPanel />
      <JobList />
    </Layout>
  );
}

export default App;
