import type { SearchResult } from "../types";
export function SearchView({
  query,
  results,
  onSelect,
}: {
  query: string;
  results: SearchResult[];
  onSelect: (result: SearchResult) => void;
}) {
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <p className="workspace-kicker">Workspace search</p>
          <h2>Search results</h2>
          <p>
            {results.length} {results.length === 1 ? "result" : "results"} for “
            {query.trim()}”
          </p>
        </div>
      </div>
      {results.length === 0 ? (
        <p className="search-empty">
          No results found. Try another title or keyword.
        </p>
      ) : (
        <div className="search-results">
          {results.map((result) => (
            <button
              type="button"
              key={`${result.type}-${result.id}`}
              className="search-result"
              onClick={() => onSelect(result)}
            >
              <span className="result-type">{result.type}</span>
              <span>
                <strong>{result.title}</strong>
                <small>{result.description}</small>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
