import React from "react";

const Filter = ({ setFilterTitle, setFilterRate }) => {
  return (
    <div className="flex gap-4 mb-4">
      <input
        type="text"
        placeholder="Search by title"
        className="p-2 border rounded-lg"
        onChange={(e) => setFilterTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        className="p-2 border rounded-lg"
        onChange={(e) => setFilterRate(Number(e.target.value))}
      />
    </div>
  );
};

export default Filter;
