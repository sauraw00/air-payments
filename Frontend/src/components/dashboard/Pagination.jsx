import React from "react";

const Pagination = ({ pageIndex, pageCount, setPageIndex }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "16px",
      }}
    >
      <button
        onClick={() => setPageIndex((p) => Math.max(p - 1, 0))}
        disabled={pageIndex === 0}
      >
        Previous
      </button>

      <span>
        Page {pageIndex + 1} of {pageCount}
      </span>

      <button
        onClick={() =>
          setPageIndex((p) => Math.min(p + 1, pageCount - 1))
        }
        disabled={pageIndex >= pageCount - 1}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
