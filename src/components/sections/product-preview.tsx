import { Container } from "@/components/ui/container";
import { Workspace } from "@/features/workspace/workspace";
import "./product-preview.css";

export function ProductPreview() {
  return (
    <section
      id="product"
      className="product-preview"
      aria-label="Interactive product preview"
    >
      <Container>
        <div className="preview-caption">
          <p className="preview-caption-label marketing-eyebrow">
            Interactive product demo
          </p>
          <p className="preview-caption-copy">
            Explore a sample workspace. Try opening a meeting, searching
            documents, or completing a task.
          </p>
        </div>
        <Workspace />
        <p className="preview-footnote">
          A closer look at how your work comes together. All content is sample
          data.
        </p>
      </Container>
    </section>
  );
}
