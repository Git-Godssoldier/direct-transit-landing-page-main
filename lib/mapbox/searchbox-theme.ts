// Shared Mapbox SearchBox options and theme (Control Theme API)
// Single source of truth for hero widget and LocationSearchInput.
// Docs: https://docs.mapbox.com/mapbox-search-js/api/web/theming/

import { CHICAGO_CENTER } from "./client"

export const SEARCH_BOX_OPTIONS = {
  proximity: CHICAGO_CENTER,
  country: "US",
  types: "address,poi,place" as const,
  language: "en",
}

const BASE_CSS_TEXT = `
  .Input {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
  .Input::placeholder {
    color: hsl(var(--muted-foreground));
  }
  .Input:focus {
    outline: none;
  }
  .Results {
    z-index: 50 !important;
    max-height: 12rem !important;
    overflow-y: auto !important;
  }
  .ResultsList {
    z-index: 50 !important;
  }
  .ResultsAttribution {
    display: none;
  }
`

const HERO_CSS_EXTRA = `
  .Input {
    background: transparent !important;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .Input:focus {
    box-shadow: none;
  }
`

const FORM_CSS_EXTRA = `
  .Input:focus {
    box-shadow: 0 0 0 2px hsl(var(--primary) / 0.2);
  }
`

export type SearchBoxThemeVariant = "hero" | "form"

export function getSearchBoxTheme(variant: SearchBoxThemeVariant) {
  const baseVariables = {
    fontFamily: "inherit",
    borderRadius: variant === "hero" ? "0.5rem" : "0.75rem",
    boxShadow: "none",
    border: "none",
    colorText: "hsl(var(--foreground))",
    colorPrimary: "hsl(var(--primary))",
  }

  if (variant === "hero") {
    return {
      variables: {
        ...baseVariables,
        padding: "0.5rem 0.5rem 0.5rem 2rem",
        colorBackground: "transparent",
        colorBackgroundHover: "hsl(var(--muted) / 0.3)",
      },
      cssText: BASE_CSS_TEXT + HERO_CSS_EXTRA,
    }
  }

  return {
    variables: {
      ...baseVariables,
      padding: "0.75rem 0.75rem 0.75rem 2.5rem",
      colorBackground: "hsl(var(--muted) / 0.3)",
      colorBackgroundHover: "hsl(var(--muted) / 0.5)",
    },
    cssText: BASE_CSS_TEXT + FORM_CSS_EXTRA,
  }
}
