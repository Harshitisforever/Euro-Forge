"use client";

import Link from "next/link";
import { geoEqualEarth, geoPath } from "d3-geo";
import { useEffect, useMemo, useRef, useState } from "react";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { exportCountries, type ExportCountry } from "@/data/exportCountries";
import { newlyDevelopedHref, newlyDevelopedProducts } from "@/data/newly-developed";
import { categories } from "@/data/products";

const topology = worldAtlas as unknown as Topology;
const countryCollectionResult = feature(topology, topology.objects.countries);
if (!("features" in countryCollectionResult)) {
  throw new Error("Natural Earth country boundaries must be a feature collection.");
}
const countryCollection = countryCollectionResult;
const worldCountries = {
  ...countryCollection,
  features: countryCollection.features.filter(({ id }) => Number(id) !== 10),
};
const worldAspectProjection = geoEqualEarth().center([0, 15]).scale(1).translate([0, 0]);
const [[worldXMin, worldYMin], [worldXMax, worldYMax]] = geoPath(worldAspectProjection).bounds(worldCountries);
const worldAspectRatio = (worldXMax - worldXMin) / (worldYMax - worldYMin);

const exportDestinations = exportCountries.filter(({ mapStatus }) => mapStatus === "confirmed-export");
const homeMarkets = exportCountries.filter(({ mapStatus }) => mapStatus === "home-market");
const mapCountries = exportCountries.filter(({ mapStatus }) => mapStatus !== "pending");
/** Country buttons, one array per row. */
const exportDestinationRows = [
  ["RUS", "BGR", "UKR"],
  ["USA", "MEX", "BRA", "CAN"],
  ["DEU", "ESP", "NLD"],
  ["TZA"],
].map((isoCodes) => isoCodes.flatMap((isoCode) => exportDestinations.filter((country) => country.isoCode === isoCode)));
const mapCountryByIsoCode = new Map(mapCountries.map((country) => [country.isoCode, country]));
const topoJsonIdByIsoCode: Record<string, string> = {
  RUS: "643",
  DEU: "276",
  BRA: "076",
  BGR: "100",
  NLD: "528",
  ESP: "724",
  TZA: "834",
  USA: "840",
  CAN: "124",
  MEX: "484",
  UKR: "804",
  IND: "356",
};
const mapCountryByTopoJsonId = new Map(
  mapCountries.map((country) => [topoJsonIdByIsoCode[country.isoCode], country]),
);
const formatProductCategory = (category: string) =>
  category.replace(/\b[a-z]/g, (letter) => letter.toUpperCase());

function productFamilyForExportCategory(category: string): string | undefined {
  const normalized = category.toLowerCase().replace(/\s*\([^)]*\)/g, "");
  const exactFamily = categories.find(({ name }) => normalized.includes(name.toLowerCase()));
  if (exactFamily) return exactFamily.slug;

  if (/cross wheel|jumbo cross|lug wrench/.test(normalized) && !/telescopic/.test(normalized)) return "cross-wheel";
  if (/wheel nut|wheel spanner/.test(normalized)) return "wheel-nut";
  if (/angle socket/.test(normalized)) return "angle-socket";
  if (/l-shape|l-shaped/.test(normalized)) return "l-shape";
  if (/tubular/.test(normalized)) return "tubular";
  if (/spark plug/.test(normalized)) return "spark-plug";
  if (/drive|socket|breaker bar|speed brace/.test(normalized) && !/shower valve/.test(normalized)) return "drive-tools";
  if (/garage|workshop|tyre lever|vice|vices|lashing|shower valve|telescopic/.test(normalized)) return "workshop";
  return undefined;
}

function productRangeHref(category: string): string {
  // Newly developed products are not in the EF families, so link to their own pages.
  const newProduct = newlyDevelopedProducts.find(({ name }) => category.toLowerCase().includes(name.toLowerCase()));
  if (newProduct) return newlyDevelopedHref(newProduct);

  if (/combination|open-end/i.test(category)) return "/tools/spanners";

  const family = productFamilyForExportCategory(category);
  return `/products${family ? `?family=${family}` : ""}#product-index`;
}

export function ExportMap() {
  const [selectedCode, setSelectedCode] = useState<string | null>(exportDestinations[0]?.isoCode ?? null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);
  const [mapSize, setMapSize] = useState({ width: 1000, height: 1000 / worldAspectRatio });
  const mapFrameRef = useRef<HTMLDivElement>(null);
  const activeCode = hoveredCode ?? selectedCode;
  const activeCountry = mapCountryByIsoCode.get(activeCode ?? "");

  useEffect(() => {
    const mapFrame = mapFrameRef.current;
    if (!mapFrame) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const width = Math.round(entry.contentRect.width);
      const height = Math.round(entry.contentRect.height);
      if (width < 1 || height < 1) return;

      setMapSize((current) => current.width === width && current.height === height
        ? current
        : { width, height });
    });
    observer.observe(mapFrame);
    return () => observer.disconnect();
  }, []);

  const projection = useMemo(() => {
    const padding = Math.min(mapSize.width, mapSize.height) * 0.04;
    return geoEqualEarth()
      .center([0, 15])
      .fitExtent(
        [[padding, padding], [mapSize.width - padding, mapSize.height - padding]],
        worldCountries,
      );
  }, [mapSize.height, mapSize.width]);
  const pathGenerator = useMemo(() => geoPath(projection), [projection]);
  const projectedCountries = useMemo(() => {
    const countries: Array<{ id: string; path: string }> = [];
    worldCountries.features.forEach((country, index) => {
      const path = pathGenerator(country);
      if (path) countries.push({ id: String(country.id ?? index), path });
    });
    return countries;
  }, [pathGenerator]);

  useEffect(() => {
    const clearSelectionOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCode(null);
        setHoveredCode(null);
      }
    };
    window.addEventListener("keydown", clearSelectionOnEscape);
    return () => window.removeEventListener("keydown", clearSelectionOnEscape);
  }, []);

  const selectCountry = (isoCode: string) => {
    setSelectedCode((current) => current === isoCode ? null : isoCode);
    setHoveredCode(null);
  };

  const renderCountryButton = (country: ExportCountry) => <button
    aria-pressed={selectedCode === country.isoCode}
    className={`export-map-destination${activeCode === country.isoCode ? " is-active" : ""}`}
    key={country.isoCode}
    onBlur={() => setHoveredCode((current) => current === country.isoCode ? null : current)}
    onClick={() => selectCountry(country.isoCode)}
    onFocus={() => setHoveredCode(country.isoCode)}
    onMouseEnter={() => setHoveredCode(country.isoCode)}
    onMouseLeave={() => setHoveredCode((current) => current === country.isoCode ? null : current)}
    type="button"
  >
    {country.country}
  </button>;

  return <section aria-labelledby="export-map-title" className="section export-map-section" id="global-reach">
    <div className="shell">
      <div className="export-map-intro">
        <div>
          <h2 className="section-title" id="export-map-title">Exported worldwide</h2>
        </div>
        <p className="export-map-count"><strong>{exportDestinations.length}</strong><span>Export markets</span></p>
      </div>

      <div className="export-map-layout">
        <div className="export-map-visual">
          <div
            className="export-world-map-frame"
            ref={mapFrameRef}
            style={{ aspectRatio: String(worldAspectRatio) }}
          >
            <svg
              aria-label={`Interactive world map showing ${exportDestinations.length} confirmed export destinations and ${homeMarkets.length} home market`}
              className="export-world-map"
              preserveAspectRatio="xMidYMid meet"
              role="group"
              viewBox={`0 0 ${mapSize.width} ${mapSize.height}`}
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  setSelectedCode(null);
                  setHoveredCode(null);
                }
              }}
            >
              {projectedCountries.map(({ id, path }) => {
                const country = mapCountryByTopoJsonId.get(id);
                if (!country) return <path aria-hidden="true" className="map-country" d={path} key={id} />;
                const isSelected = selectedCode === country.isoCode;
                const mapClass = country.mapStatus === "home-market" ? "map-country-home-market" : "map-country-confirmed";
                const countryLabel = country.mapStatus === "home-market" ? "home market" : "confirmed export destination";
                return <path
                  aria-label={`${country.country}, ${countryLabel}`}
                  aria-pressed={isSelected}
                  className={`map-country ${mapClass}${isSelected ? " is-selected" : ""}${hoveredCode === country.isoCode ? " is-hovered" : ""}`}
                  d={path}
                  key={id}
                  role="button"
                  tabIndex={0}
                  onBlur={() => setHoveredCode((current) => current === country.isoCode ? null : current)}
                  onClick={(event) => {
                    event.stopPropagation();
                    selectCountry(country.isoCode);
                  }}
                  onFocus={() => setHoveredCode(country.isoCode)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      selectCountry(country.isoCode);
                    }
                  }}
                  onMouseEnter={() => setHoveredCode(country.isoCode)}
                  onMouseLeave={() => setHoveredCode((current) => current === country.isoCode ? null : current)}
                />;
              })}
              {/* Drawn last so neighbouring countries cannot cover part of the border. */}
              {projectedCountries.map(({ id, path }) => {
                const isoCode = mapCountryByTopoJsonId.get(id)?.isoCode;
                if (!isoCode || (isoCode !== selectedCode && isoCode !== hoveredCode)) return null;
                return <path aria-hidden="true" className={`map-country-outline${isoCode === selectedCode ? " is-selected" : ""}${isoCode === hoveredCode ? " is-hovered" : ""}`} d={path} key={`outline-${id}`} />;
              })}
            </svg>
          </div>
          <div aria-label="Map legend" className="export-map-legend">
            <span><i className="legend-confirmed" />Confirmed export destinations</span>
            <span><i className="legend-home-market" />Home market</span>
            <span><i className="legend-other" />Other countries</span>
          </div>
          <p className="export-map-source">Map boundaries: Natural Earth.</p>
        </div>

        <aside aria-live="polite" className="export-country-panel">
          <div className="export-map-market-nav">
            <div className="export-map-destinations">
              <p className="export-country-categories-label">Export destinations</p>
              <div className="export-map-destination-rows">
                {exportDestinationRows.map((row) => <div className="export-map-destination-list" key={row[0]?.isoCode}>{row.map(renderCountryButton)}</div>)}
              </div>
            </div>
            {homeMarkets.length > 0 ? <div className="export-map-destinations">
              <p className="export-country-categories-label">Home market</p>
              <div className="export-map-destination-list">{homeMarkets.map(renderCountryButton)}</div>
            </div> : null}
          </div>
          {activeCountry ? <>
            <div className="export-country-title">
              <h3>{activeCountry.country}</h3>
              <p className="label">{activeCountry.mapStatus === "home-market" ? "Home market" : `Export market, ${activeCountry.region}`}</p>
            </div>
            <p className="export-country-description">{activeCountry.popupText}</p>
            <div className="export-country-categories-heading">
              <p className="export-country-categories-label">Automotive hand tool categories</p>
              {activeCountry.catalogueScope ? <p className="export-country-scope">Full catalogue</p> : null}
            </div>
            <ul className="export-category-list">
              {activeCountry.productCategories.map((category) => {
                const detailsStart = category.indexOf(" (");
                const name = detailsStart === -1 ? category : category.slice(0, detailsStart);
                const details = detailsStart === -1 ? null : category.slice(detailsStart + 1);
                return <li key={category}>
                  <Link className="export-category-link" href={productRangeHref(name)}>
                    <span>{formatProductCategory(name)}</span>
                    {details ? <small>{formatProductCategory(details)}</small> : null}
                  </Link>
                </li>;
              })}
            </ul>
          </> : <>
            <div className="export-country-title">
              <h3>Select a market</h3>
              <p className="label">Explore export markets</p>
            </div>
            <p className="muted">Choose a country on the map or from the list to explore its automotive hand tool categories.</p>
          </>}
        </aside>
      </div>
    </div>
  </section>;
}
