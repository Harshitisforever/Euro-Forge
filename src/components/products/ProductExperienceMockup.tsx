"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories } from "@/data/products";
import { productImages } from "@/data/product-images";

const standards = ["DIN", "ASME"] as const;
const finishes = ["Mirror Finish (Full Polish)", "Semi Matte", "Satin", "Matte"];
const platings = ["Chrome-Nickel Plated", "Zinc Plated"];
const hardening = ["Full Hardening", "Socket Hardening"];

function OptionGroup({ label, options, selected, onSelect }: {
  label: string;
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}) {
  return <fieldset className="preview-option-group">
    <legend>{label}</legend>
    <div className="preview-option-list">
      {options.map((option) => <button aria-pressed={selected === option} className="preview-option" key={option} onClick={() => onSelect(option)} type="button">
        <span className="preview-option-image">Sample photo pending</span>
        <span><strong>{option}</strong><small>Close-up image and approved description pending.</small></span>
      </button>)}
    </div>
  </fieldset>;
}

export function ProductExperienceMockup() {
  const [standard, setStandard] = useState<(typeof standards)[number]>("DIN");
  const [selectedSize, setSelectedSize] = useState(0);
  const [finish, setFinish] = useState(finishes[0]);
  const [plating, setPlating] = useState(platings[0]);
  const [hardeningOption, setHardeningOption] = useState(hardening[0]);
  const product = "EF 100 — Heavy Duty Wheel Nut Wrench";

  const enquiryParams = new URLSearchParams({
    product,
    dimensions: `Size option ${String(selectedSize + 1).padStart(2, "0")} — awaiting approved size value`,
    finish,
    message: `Preview selection: ${standard} standard; ${plating}; ${hardeningOption}. Final size and technical data will come from the approved product sheet.`,
  });

  return <>
    <section className="section topline">
      <div className="shell">
        <p className="label">01 / Proposed navigation</p>
        <h2 className="section-title">Products → Family → Product → Size</h2>
        <p className="body-copy">The Products dropdown in the site header puts Newly Developed first, followed by every catalogue family in the requested order.</p>
        <ol className="preview-family-list">
          {categories.map((category, index) => <li key={category.slug}><span>0{index + 1}</span>{category.name}</li>)}
        </ol>
      </div>
    </section>

    <section className="section topline">
      <div className="shell">
        <p className="label">02 / Size page structure</p>
        <h2 className="section-title">One page per size, with one standard selector</h2>
        <p className="body-copy">This is a layout preview, not a technical product page. No size, dimensions, torque value or standard-specific claim has been invented.</p>
        <div className="preview-size-page">
          <div className="preview-product-heading">
            <div>
              <p className="product-reference">WHEEL NUT WRENCHES / EF 100</p>
              <h3>Heavy Duty Wheel Nut Wrench</h3>
            </div>
            <div aria-label="Select standard" className="preview-standard-switch" role="group">
              {standards.map((item) => <button aria-pressed={standard === item} key={item} onClick={() => setStandard(item)} type="button">{item}</button>)}
            </div>
          </div>
          <p className="preview-data-note">The {standard} selector will switch the drawing, dimensions, description and torque values together.</p>
          <div aria-label="Available size preview cards" className="preview-size-options">
            {[0, 1, 2].map((sizeIndex) => <button aria-pressed={selectedSize === sizeIndex} className="preview-size-card" key={sizeIndex} onClick={() => setSelectedSize(sizeIndex)} type="button">
              <span>Size option {String(sizeIndex + 1).padStart(2, "0")}</span>
              <small>Actual size loaded from spreadsheet</small>
            </button>)}
          </div>
          <div className="preview-gallery">
            <div className="preview-gallery-photo">
              <Image alt="Supplied product photo for Euro Forge EF 100" fill sizes="(max-width: 760px) 100vw, 55vw" src={productImages[100][0]} />
              <span>Front view / supplied product photo · angle confirmation pending</span>
            </div>
            {["Top view", "Side view", `DIN drawing${standard === "DIN" ? " · selected" : ""}`, `ASME drawing${standard === "ASME" ? " · selected" : ""}`].map((label) => <div className="preview-image-placeholder" key={label}>
              <span>{label}</span>
              <small>{label.includes("drawing") ? "Dimensioned technical drawing pending" : "Size-specific photo pending"}</small>
            </div>)}
          </div>
          <div className="preview-standard-details">
            <div>
              <p className="label">{standard} / Description</p>
              <p className="muted">Standard-specific product description will load from the approved spreadsheet.</p>
            </div>
            <div>
              <p className="label">{standard} / Specifications</p>
              <dl className="preview-spec-table">
                {["Dimensions", "Weight", "Material", "Hardness", "Test torque"].map((item) => <div key={item}><dt>{item}</dt><dd>Awaiting approved data</dd></div>)}
              </dl>
            </div>
          </div>
          <div className="preview-options">
            <p className="label">03 / Select options</p>
            <OptionGroup label="Finish" onSelect={setFinish} options={finishes} selected={finish} />
            <OptionGroup label="Plating" onSelect={setPlating} options={platings} selected={plating} />
            <OptionGroup label="Hardening" onSelect={setHardeningOption} options={hardening} selected={hardeningOption} />
          </div>
          <Link className="btn btn-primary" href={`/contact?${enquiryParams.toString()}`}>Enquire about this size</Link>
        </div>
      </div>
    </section>

  </>;
}
