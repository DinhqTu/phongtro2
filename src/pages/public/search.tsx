import ListingsSection from "@/components/layout/ListingsSection";
import { useMemo } from "react";
import { useLocation } from "react-router-dom";

const SearchPage = () => {
  const { search } = useLocation();

  // Convert query string → URLSearchParams
  const query = useMemo(() => {
    return new URLSearchParams(search);
  }, [search]);

  console.log("search params:", Object.fromEntries(query.entries()));
  return (
    <div>
      <main className="flex-1">
        <div className="max-w-7xl mx-auto py-4">
          <ListingsSection />
        </div>
      </main>
    </div>
  );
};

export default SearchPage;
