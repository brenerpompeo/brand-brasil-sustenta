/**
 * @file tokens.js — Brasil Sustenta Design Tokens
 * Auto-gerado a partir de src/data/tokens.json.
 */

export const tokens = {
  "_meta": {
    "name": "Brasil Sustenta — Design System v3",
    "version": "3.0.0",
    "direction": "Editorial contemporânea, mobile-first e acessível",
    "source": "src/data/tokens.json",
    "snapshot": "2026-12-13",
    "note": "Fonte única da verdade para tokens exportados ao site, CMS e app."
  },
  "color": {
    "base": [
      {
        "name": "paper",
        "var": "--ed-paper",
        "hex": "#F1F0EB",
        "label": "Papel",
        "use": "Fundo editorial claro"
      },
      {
        "name": "ink",
        "var": "--ed-ink",
        "hex": "#252522",
        "label": "Tinta",
        "use": "Texto e superfícies escuras"
      },
      {
        "name": "surface",
        "var": "--ed-surface",
        "hex": "#FFFFFF",
        "label": "Superfície",
        "use": "Cards, formulários e painéis"
      },
      {
        "name": "paper-deep",
        "var": "--ed-paper-deep",
        "hex": "#ECEBE3",
        "label": "Papel profundo",
        "use": "Variação de fundo"
      }
    ],
    "persona": [
      {
        "name": "green",
        "var": "--ed-green",
        "hex": "#075C38",
        "label": "Verde Brasil",
        "use": "Ação, links e navegação ativa"
      },
      {
        "name": "yellow",
        "var": "--ed-yellow",
        "hex": "#FFD600",
        "label": "Amarelo",
        "use": "Ação primária e destaque"
      },
      {
        "name": "blue",
        "var": "--ed-blue",
        "hex": "#1744AD",
        "label": "Azul",
        "use": "Encontros e estados institucionais"
      }
    ],
    "status": [
      {
        "name": "error",
        "var": "--ed-erro",
        "hex": "#9A1F14",
        "label": "Erro",
        "use": "Falhas e validações"
      }
    ],
    "border": [
      {
        "name": "line",
        "var": "--ed-line",
        "value": "rgba(37, 37, 34, 0.18)",
        "label": "Linha editorial",
        "use": "Divisores e bordas"
      },
      {
        "name": "hairline",
        "var": "--ed-hairline",
        "value": "rgba(37, 37, 34, 0.10)",
        "label": "Hairline",
        "use": "Separações sutis"
      }
    ]
  },
  "typography": {
    "families": {
      "display": {
        "var": "--ed-font-display",
        "stack": "Outfit, sans-serif",
        "role": "Títulos e chamadas"
      },
      "body": {
        "var": "--ed-font-body",
        "stack": "Outfit, sans-serif",
        "role": "Texto e interface"
      },
      "signature": {
        "var": "--ed-font-signature",
        "stack": "Antonio, sans-serif",
        "role": "Marca e selos"
      },
      "mono": {
        "var": "--ed-font-mono",
        "stack": "\"Geist Mono\", monospace",
        "role": "Índices e metadados"
      },
      "script": {
        "var": "--ed-font-script",
        "stack": "Yellowtail, cursive",
        "role": "Assinatura BS. quando aplicável"
      }
    },
    "scale": [
      {
        "level": "Display",
        "family": "Outfit",
        "size": "clamp(3rem, 8vw, 7rem)",
        "tracking": "-0.06em"
      },
      {
        "level": "H1",
        "family": "Outfit",
        "size": "clamp(2.5rem, 6vw, 5rem)",
        "tracking": "-0.055em"
      },
      {
        "level": "Body",
        "family": "Outfit",
        "size": "1rem",
        "lineHeight": "1.6"
      },
      {
        "level": "Kicker",
        "family": "Geist Mono",
        "size": "0.75rem",
        "tracking": "0.12em"
      }
    ]
  },
  "radius": [
    {
      "name": "sm",
      "var": "--ed-raio-1",
      "value": "12px"
    },
    {
      "name": "md",
      "var": "--ed-raio-2",
      "value": "16px"
    },
    {
      "name": "lg",
      "var": "--ed-raio-3",
      "value": "24px"
    },
    {
      "name": "xl",
      "var": "--ed-raio-4",
      "value": "32px"
    },
    {
      "name": "pill",
      "var": "--ed-raio-pill",
      "value": "999px"
    }
  ],
  "glass": [
    {
      "name": "photo",
      "var": "--ed-glass-photo",
      "value": "color-mix(in srgb, #252522 78%, transparent)",
      "label": "Placa sobre fotografia"
    },
    {
      "name": "surface",
      "var": "--ed-glass-surface",
      "value": "color-mix(in srgb, #FFFFFF 92%, transparent)",
      "label": "Superfície translúcida"
    }
  ],
  "gradient": [],
  "cta": [
    {
      "name": "primary",
      "var": "--ed-cta-primary",
      "value": "#FFD600",
      "label": "Ação primária"
    },
    {
      "name": "secondary",
      "var": "--ed-cta-secondary",
      "value": "#FFFFFF",
      "label": "Ação secundária"
    }
  ],
  "motion": {
    "ease": "cubic-bezier(0.23, 1, 0.32, 1)",
    "duration": "220ms interação · 520ms entrada",
    "properties": "transform · opacity",
    "tokens": [
      {
        "name": "duration-interaction",
        "var": "--ed-dur-interacao",
        "value": "220ms",
        "label": "Interação"
      },
      {
        "name": "duration-enter",
        "var": "--ed-dur-entrada",
        "value": "520ms",
        "label": "Entrada"
      }
    ]
  },
  "ods": []
};

export const flatTokens = {
  "--ed-font-display": "Outfit, sans-serif",
  "--ed-font-body": "Outfit, sans-serif",
  "--ed-font-signature": "Antonio, sans-serif",
  "--ed-font-mono": "\"Geist Mono\", monospace",
  "--ed-font-script": "Yellowtail, cursive",
  "--ed-paper": "#F1F0EB",
  "--ed-ink": "#252522",
  "--ed-surface": "#FFFFFF",
  "--ed-paper-deep": "#ECEBE3",
  "--ed-green": "#075C38",
  "--ed-yellow": "#FFD600",
  "--ed-blue": "#1744AD",
  "--ed-erro": "#9A1F14",
  "--ed-line": "rgba(37, 37, 34, 0.18)",
  "--ed-hairline": "rgba(37, 37, 34, 0.10)",
  "--ed-raio-1": "12px",
  "--ed-raio-2": "16px",
  "--ed-raio-3": "24px",
  "--ed-raio-4": "32px",
  "--ed-raio-pill": "999px",
  "--ed-glass-photo": "color-mix(in srgb, #252522 78%, transparent)",
  "--ed-glass-surface": "color-mix(in srgb, #FFFFFF 92%, transparent)",
  "--ed-cta-primary": "#FFD600",
  "--ed-cta-secondary": "#FFFFFF",
  "--ed-dur-interacao": "220ms",
  "--ed-dur-entrada": "520ms"
};

export const colors = {
  base: [
  {
    "name": "paper",
    "var": "--ed-paper",
    "hex": "#F1F0EB",
    "label": "Papel",
    "use": "Fundo editorial claro"
  },
  {
    "name": "ink",
    "var": "--ed-ink",
    "hex": "#252522",
    "label": "Tinta",
    "use": "Texto e superfícies escuras"
  },
  {
    "name": "surface",
    "var": "--ed-surface",
    "hex": "#FFFFFF",
    "label": "Superfície",
    "use": "Cards, formulários e painéis"
  },
  {
    "name": "paper-deep",
    "var": "--ed-paper-deep",
    "hex": "#ECEBE3",
    "label": "Papel profundo",
    "use": "Variação de fundo"
  }
],
  persona: [
  {
    "name": "green",
    "var": "--ed-green",
    "hex": "#075C38",
    "label": "Verde Brasil",
    "use": "Ação, links e navegação ativa"
  },
  {
    "name": "yellow",
    "var": "--ed-yellow",
    "hex": "#FFD600",
    "label": "Amarelo",
    "use": "Ação primária e destaque"
  },
  {
    "name": "blue",
    "var": "--ed-blue",
    "hex": "#1744AD",
    "label": "Azul",
    "use": "Encontros e estados institucionais"
  }
],
  status: [
  {
    "name": "error",
    "var": "--ed-erro",
    "hex": "#9A1F14",
    "label": "Erro",
    "use": "Falhas e validações"
  }
],
  border: [
  {
    "name": "line",
    "var": "--ed-line",
    "value": "rgba(37, 37, 34, 0.18)",
    "label": "Linha editorial",
    "use": "Divisores e bordas"
  },
  {
    "name": "hairline",
    "var": "--ed-hairline",
    "value": "rgba(37, 37, 34, 0.10)",
    "label": "Hairline",
    "use": "Separações sutis"
  }
],
  ods: [],
};

export const typography = {
  "families": {
    "display": {
      "var": "--ed-font-display",
      "stack": "Outfit, sans-serif",
      "role": "Títulos e chamadas"
    },
    "body": {
      "var": "--ed-font-body",
      "stack": "Outfit, sans-serif",
      "role": "Texto e interface"
    },
    "signature": {
      "var": "--ed-font-signature",
      "stack": "Antonio, sans-serif",
      "role": "Marca e selos"
    },
    "mono": {
      "var": "--ed-font-mono",
      "stack": "\"Geist Mono\", monospace",
      "role": "Índices e metadados"
    },
    "script": {
      "var": "--ed-font-script",
      "stack": "Yellowtail, cursive",
      "role": "Assinatura BS. quando aplicável"
    }
  },
  "scale": [
    {
      "level": "Display",
      "family": "Outfit",
      "size": "clamp(3rem, 8vw, 7rem)",
      "tracking": "-0.06em"
    },
    {
      "level": "H1",
      "family": "Outfit",
      "size": "clamp(2.5rem, 6vw, 5rem)",
      "tracking": "-0.055em"
    },
    {
      "level": "Body",
      "family": "Outfit",
      "size": "1rem",
      "lineHeight": "1.6"
    },
    {
      "level": "Kicker",
      "family": "Geist Mono",
      "size": "0.75rem",
      "tracking": "0.12em"
    }
  ]
};

export const radius = [
  {
    "name": "sm",
    "var": "--ed-raio-1",
    "value": "12px"
  },
  {
    "name": "md",
    "var": "--ed-raio-2",
    "value": "16px"
  },
  {
    "name": "lg",
    "var": "--ed-raio-3",
    "value": "24px"
  },
  {
    "name": "xl",
    "var": "--ed-raio-4",
    "value": "32px"
  },
  {
    "name": "pill",
    "var": "--ed-raio-pill",
    "value": "999px"
  }
];

export const motion = {
  "ease": "cubic-bezier(0.23, 1, 0.32, 1)",
  "duration": "220ms interação · 520ms entrada",
  "properties": "transform · opacity",
  "tokens": [
    {
      "name": "duration-interaction",
      "var": "--ed-dur-interacao",
      "value": "220ms",
      "label": "Interação"
    },
    {
      "name": "duration-enter",
      "var": "--ed-dur-entrada",
      "value": "520ms",
      "label": "Entrada"
    }
  ]
};

export const glass = [
  {
    "name": "photo",
    "var": "--ed-glass-photo",
    "value": "color-mix(in srgb, #252522 78%, transparent)",
    "label": "Placa sobre fotografia"
  },
  {
    "name": "surface",
    "var": "--ed-glass-surface",
    "value": "color-mix(in srgb, #FFFFFF 92%, transparent)",
    "label": "Superfície translúcida"
  }
];

export const gradient = [];

export const cta = [
  {
    "name": "primary",
    "var": "--ed-cta-primary",
    "value": "#FFD600",
    "label": "Ação primária"
  },
  {
    "name": "secondary",
    "var": "--ed-cta-secondary",
    "value": "#FFFFFF",
    "label": "Ação secundária"
  }
];

export const ods = [];

export default tokens;
