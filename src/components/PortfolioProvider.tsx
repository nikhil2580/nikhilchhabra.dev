"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { CaseId, CaseStudy, Domain, Layer, Portfolio, SkillId } from "@/data/portfolio";

export interface Filters {
  domain?: Domain;
  layer?: Layer;
  skill?: SkillId;
}

interface PortfolioState {
  data: Portfolio;
  filters: Filters;
  setFilters: (filters: Filters) => void;
  drawer: "case" | "contact" | null;
  /** Stays set while its drawer slides shut. */
  caseStudy: CaseStudy | undefined;
  openCase: (id: CaseId) => void;
  openContact: () => void;
  closeDrawer: () => void;
}

const PortfolioContext = createContext<PortfolioState | null>(null);

export function usePortfolio() {
  const state = useContext(PortfolioContext);
  if (!state) throw new Error("usePortfolio needs a PortfolioProvider above it.");
  return state;
}

export function PortfolioProvider({ data, children }: { data: Portfolio; children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>({});
  const [drawer, setDrawer] = useState<PortfolioState["drawer"]>(null);
  const [caseId, setCaseId] = useState<CaseId>();

  const openCase = (id: CaseId) => {
    setCaseId(id);
    setDrawer("case");
  };

  return (
    <PortfolioContext
      value={{
        data,
        filters,
        setFilters,
        drawer,
        caseStudy: data.caseStudies.find(({ id }) => id === caseId),
        openCase,
        openContact: () => setDrawer("contact"),
        closeDrawer: () => setDrawer(null),
      }}
    >
      {children}
    </PortfolioContext>
  );
}
