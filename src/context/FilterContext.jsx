import { createContext, useContext, useEffect, useState } from "react";

const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
  /* ---------------- Community Filters ---------------- */

  const [communitySearch, setCommunitySearch] = useState(
    localStorage.getItem("communitySearch") || ""
  );

  const [communityCategory, setCommunityCategory] = useState(
    localStorage.getItem("communityCategory") || "All"
  );

  /* ---------------- Marketplace Filters ---------------- */

  const [marketplaceSearch, setMarketplaceSearch] = useState(
    localStorage.getItem("marketplaceSearch") || ""
  );

  const [marketplaceCategory, setMarketplaceCategory] = useState(
    localStorage.getItem("marketplaceCategory") || "All"
  );

  const [marketplaceCondition, setMarketplaceCondition] = useState(
    localStorage.getItem("marketplaceCondition") || "All"
  );

  const [marketplaceSort, setMarketplaceSort] = useState(
    localStorage.getItem("marketplaceSort") || "Newest"
  );

  /* ---------------- Save Community Filters ---------------- */

  useEffect(() => {
    localStorage.setItem("communitySearch", communitySearch);
  }, [communitySearch]);

  useEffect(() => {
    localStorage.setItem("communityCategory", communityCategory);
  }, [communityCategory]);

  /* ---------------- Save Marketplace Filters ---------------- */

  useEffect(() => {
    localStorage.setItem("marketplaceSearch", marketplaceSearch);
  }, [marketplaceSearch]);

  useEffect(() => {
    localStorage.setItem("marketplaceCategory", marketplaceCategory);
  }, [marketplaceCategory]);

  useEffect(() => {
    localStorage.setItem("marketplaceCondition", marketplaceCondition);
  }, [marketplaceCondition]);

  useEffect(() => {
    localStorage.setItem("marketplaceSort", marketplaceSort);
  }, [marketplaceSort]);

  return (
    <FilterContext.Provider
      value={{
        /* Community */
        communitySearch,
        setCommunitySearch,
        communityCategory,
        setCommunityCategory,

        /* Marketplace */
        marketplaceSearch,
        setMarketplaceSearch,
        marketplaceCategory,
        setMarketplaceCategory,
        marketplaceCondition,
        setMarketplaceCondition,
        marketplaceSort,
        setMarketplaceSort,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = () => useContext(FilterContext);