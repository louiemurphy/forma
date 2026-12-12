import { ArrowLeft, FileText } from "lucide-react";
import { documents, userName } from "../data/mock-data";
export function DocumentsView({
  selectedId,
  onSelect,
}: {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const document = documents.find((item) => item.id === selectedId);
  if (document)
    return (
      <article className="workspace-view detail-view">
        <button
          type="button"
          className="back-button"
          onClick={() => onSelect(null)}
        >
          <ArrowLeft size={15} /> All documents
        </button>
        <p className="workspace-kicker">
          {document.category} · Sample document
        </p>
        <h2>{document.title}</h2>
        <div className="detail-meta">
          <span>Updated {document.updated}</span>
          <span>Owner: {userName(document.ownerId)}</span>
        </div>
        <div className="document-content">
          {document.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    );
  return (
    <div className="workspace-view">
      <div className="view-heading">
        <div>
          <p className="workspace-kicker">Team knowledge</p>
          <h2>Documents</h2>
          <p>Useful context, shared in one place.</p>
        </div>
        <span className="today-label">{documents.length} documents</span>
      </div>
      <div className="list-heading">
        <span>Document</span>
        <span>Updated</span>
      </div>
      {documents.map((item) => (
        <button
          type="button"
          key={item.id}
          className="meeting-list-row document-row"
          onClick={() => onSelect(item.id)}
        >
          <span className="item-icon item-icon-document">
            <FileText size={16} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <span className="item-text">
            <strong>{item.title}</strong>
            <small>
              {item.category} · {item.excerpt}
            </small>
          </span>
          <span className="meeting-date">{item.updated}</span>
        </button>
      ))}
    </div>
  );
}
