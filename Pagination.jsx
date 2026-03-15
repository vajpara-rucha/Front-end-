export default function Pagination({ page, setPage, totalPages }) {
  return (
    <div className="flex justify-center items-center gap-4 mt-4">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-40"
      >
        Prev
      </button>

      <span className="font-semibold">
        {page} / {totalPages}
      </span>

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}
