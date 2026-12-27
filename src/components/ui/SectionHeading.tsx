export function SectionHeading({ title, copy, id }: { title: string; copy?: string; id?: string }) {
  return <div className="section-heading" id={id}>
    <h2 className="section-title">{title}</h2>
    {copy && <p className="body-copy">{copy}</p>}
  </div>;
}
