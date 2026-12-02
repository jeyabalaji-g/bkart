import React from "react";
import "./Pagination.css";

const Pagination = ({
  currentPage,
  totalPages,
  totalRecords,
  limit,
  onPageChange,
}) => {

  const startRecord =
    totalRecords === 0 ? 0 : (currentPage - 1) * limit + 1;

  const endRecord = Math.min(currentPage * limit, totalRecords);

  return (
    <div className="pagination-container">

      <div className="pagination-info">
        Showing {startRecord} - {endRecord} of {totalRecords} records
      </div>

      <div className="pagination-buttons">

        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={currentPage === index + 1 ? "active-page" : ""}
            onClick={() => onPageChange(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default Pagination;