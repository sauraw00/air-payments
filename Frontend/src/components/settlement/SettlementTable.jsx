import React from "react";
import { useTable, useSortBy } from "react-table";

const data = [
  {
    id: 1,
    merchant: "GANGAWIN (INR)",
    bankTime: "2026-01-04 01:16:16",
    paymentId: "S36",
    toBank: "Punjab National Bank 1234567890 GANGAWIN",
    settlementDate: "2026-01-04 00:00:00",
    paymentDate: "2026-01-04 01:16:16",
    receipt: "NONE",
    type: "NORMAL",
    amount: 118000.0,
    status: "Paid"
  },
  {
    id: 2,
    merchant: "GANGAWIN (INR)",
    bankTime: "2026-01-04 00:22:27",
    paymentId: "S35",
    toBank: "UCO Bank 1234567890 TESTING",
    settlementDate: "2026-01-04 00:00:00",
    paymentDate: "2026-01-04 00:22:27",
    receipt: "NONE",
    type: "NORMAL",
    amount: 10000.0,
    status: "Failed"
  }
];

const columns = [
  { 
    Header: "#", 
    accessor: "id",
    Cell: ({ row }) => row.index + 1,
    disableSortBy: true
  },
  { 
    Header: "Merchant Name", 
    accessor: "merchant" 
  },
  { 
    Header: "Bank Time", 
    accessor: "bankTime" 
  },
  { 
    Header: "Payment ID", 
    accessor: "paymentId" 
  },
  { 
    Header: "To Bank", 
    accessor: "toBank" 
  },
  { 
    Header: "Settlement Date", 
    accessor: "settlementDate" 
  },
  { 
    Header: "Payment Date", 
    accessor: "paymentDate" 
  },
  { 
    Header: "Receipt", 
    accessor: "receipt" 
  },
  { 
    Header: "Type", 
    accessor: "type" 
  },
  {
    Header: "Payment Amount",
    accessor: "amount",
    Cell: ({ value }) => (
      <span className="font-medium">
        {value ? value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "-"}
      </span>
    )
  },
  {
    Header: "Status",
    accessor: "status",
    Cell: ({ value }) => (
      <span
        className={`px-3 py-1 rounded-full text-sm font-medium text-white ${
          value === "Paid"
            ? "bg-green-500"
            : value === "Failed"
            ? "bg-red-500"
            : "bg-gray-500"
        }`}
      >
        {value}
      </span>
    )
  }
];

const SettlementTable = () => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data }, useSortBy);

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-gray-200">
      <table {...getTableProps()} className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-200 cursor-pointer hover:bg-gray-100"
                >
                  <div className="flex items-center gap-2">
                    {column.render("Header")}
                    {column.canSort && (
                      <span className="text-gray-400">
                        {column.isSorted ? (
                          column.isSortedDesc ? (
                            <span>▼</span>
                          ) : (
                            <span>▲</span>
                          )
                        ) : (
                          <span className="opacity-50">▲</span>
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody {...getTableBodyProps()} className="bg-white divide-y divide-gray-200">
          {rows.map((row) => {
            prepareRow(row);
            return (
              <tr 
                {...row.getRowProps()} 
                className="hover:bg-gray-50 transition-colors"
              >
                {row.cells.map((cell) => (
                  <td
                    {...cell.getCellProps()}
                    className="px-4 py-3 text-sm text-gray-700 whitespace-nowrap"
                  >
                    {cell.render("Cell")}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SettlementTable;
