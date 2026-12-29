import type { ProductSpec } from "@/data/product-specs";
import { publicAssetIfAvailable } from "@/lib/public-asset";

/** Dimension drawings and size charts for one product. */
export function ProductSpecs({ title, specs }: { title: string; specs: ProductSpec }) {
  const drawings = specs.drawings.filter(({ src }) => publicAssetIfAvailable(src));

  return <div className="product-subsection">
    <h2 className="section-title">Size chart</h2>
    <div className={`product-specs${drawings.length > 0 ? " has-drawings" : ""}`}>
      {drawings.length > 0 && <div className="spec-drawings">
        {drawings.map(({ src, width, height }, index) => <div className="spec-drawing" key={src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={index === 0 ? `${title} dimension drawing` : `${title} in use, drawing ${index}`} height={height} loading="lazy" src={src} width={width} />
        </div>)}
      </div>}
      <div className="spec-tables">
        {specs.tables.map((table, tableIndex) => <div className="spec-table-block" key={table.title ?? tableIndex}>
          {table.title && <h3>{table.title}</h3>}
          <div aria-label={`${title} ${table.title ?? "size chart"}`} className="spec-table-scroll" role="region" tabIndex={0}>
            <table className="spec-table">
              <thead><tr>{table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
              <tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>
                {row.map((cell, cellIndex) => cellIndex === 0 ? <th key={cellIndex} scope="row">{cell}</th> : <td key={cellIndex}>{cell}</td>)}
              </tr>)}</tbody>
            </table>
          </div>
        </div>)}
        {specs.note && <p className="spec-note">{specs.note}</p>}
      </div>
    </div>
  </div>;
}
