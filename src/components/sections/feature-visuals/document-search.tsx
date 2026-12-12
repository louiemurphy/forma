import { Search, FileText } from "lucide-react";
import { documents } from "@/features/workspace/data/mock-data";

export function DocumentSearch() {
  const matches = documents.filter((doc) =>
    ["requirements", "research"].includes(doc.id),
  );
  const research = documents.find((doc) => doc.id === "research")!;
  return (
    <figure
      className="feature-visual document-visual"
      aria-label="Example keyword search for onboarding with two sample documents and a research excerpt"
    >
      <div className="document-window">
        <div className="visual-chrome">
          <span>Studio North / Documents</span>
          <span>Sample</span>
        </div>
        <div className="document-inner">
          <p className="visual-label">Find in workspace</p>
          <div className="illustrated-search">
            <Search size={17} aria-hidden="true" />
            <span>Onboarding</span>
            <span className="search-caption">Example query</span>
          </div>
          <p className="visual-label search-results-label">
            2 matching documents
          </p>
          <div className="document-results">
            {matches.map((doc) => (
              <div className="document-result" key={doc.id}>
                <FileText size={17} aria-hidden="true" />
                <div>
                  <strong>{doc.title}</strong>
                  <span>
                    {doc.category} · Updated {doc.updated}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="excerpt-block">
            <p className="visual-label">From {research.title}</p>
            <p>“{research.content[0]}”</p>
          </div>
        </div>
      </div>
      <figcaption>Sample keyword search · No live AI answers</figcaption>
    </figure>
  );
}
