import React, { useState } from "react";
import SettlementHeader from "../components/settlement/SettlementHeader";
import SettlementFilters from "../components/settlement/SettlementFilters";
import SettlementTable from "../components/settlement/SettlementTable";

const SettlementHistory = () => {
  const [filters, setFilters] = useState({
    filterBy: "Payment Date",
    fromDate: "2026-01-04",
    toDate: "2026-01-10"
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <SettlementHeader />
        <SettlementFilters filters={filters} setFilters={setFilters} />
        <div className="mt-8">
          <SettlementTable />
        </div>
      </div>
    </div>
  );
};

export default SettlementHistory;
