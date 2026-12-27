/**
 * Point in the coordinate system of the map data (SVG user units).
 */
export type CountryMapDataCoordinates = {
  x: number;
  y: number;
};

/**
 * Outline of a single country.
 */
export type CountryMapDataCountry = {
  /**
   * SVG path (`d` attribute) of the country.
   */
  path: string;
  /**
   * Point where a label should be placed so it is best visible inside the country (pole of
   * inaccessibility).
   */
  polylabel: CountryMapDataCoordinates;
  /**
   * Geometric center of the country. Not set for `single.json`.
   */
  centroid?: CountryMapDataCoordinates;
  /**
   * View box (`x y width height`) that frames exactly this country. Only set for `single.json`.
   */
  viewBox?: string;
};

/**
 * Country outlines by ISO 3166-1 alpha-2 country code.
 */
export type CountryMapData = Record<string, CountryMapDataCountry>;
