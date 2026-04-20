/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,ts}"],

  theme: {
    extend: {
      colors: {
        /*
        |--------------------------------------------------------------------------
        | 🔵 PRIMARY (Azul Industrial)
        |--------------------------------------------------------------------------
        | Cor principal do sistema.
        | Use para botões principais, links ativos, destaques importantes.
        | Transmite confiança e organização.
        */
        primary: {
          50: "#eef4ff",
          100: "#d9e4ff",
          200: "#b3c8ff",
          300: "#8cacff",
          400: "#6690ff",
          500: "#3f74ff", // Cor principal padrão
          600: "#2f5ed6",
          700: "#2349a8",
          800: "#18337a",
          900: "#0e1e4d",
        },

        /*
        |--------------------------------------------------------------------------
        | 🟠 SECONDARY (Laranja Construção)
        |--------------------------------------------------------------------------
        | Use para botões de ação, CTA, "Nova Entrada", "Adicionar Produto".
        | Remete a construção e ação.
        */
        secondary: {
          50: "#fff4e6",
          100: "#ffe5cc",
          200: "#ffcc99",
          300: "#ffb366",
          400: "#ff9933",
          500: "#ff8000", // Principal
          600: "#cc6600",
          700: "#994d00",
          800: "#663300",
          900: "#331a00",
        },

        /*
        |--------------------------------------------------------------------------
        | 🟢 SUCCESS (Estoque OK)
        |--------------------------------------------------------------------------
        | Use para:
        | - Produto disponível
        | - Entrada confirmada
        | - Status positivo
        */
        success: {
          50: "#e6f9f0",
          100: "#ccf2e1",
          200: "#99e6c3",
          300: "#66d9a6",
          400: "#33cc88",
          500: "#00b36b", // Principal
          600: "#008c54",
          700: "#00663d",
          800: "#004d2e",
          900: "#00331f",
        },

        /*
        |--------------------------------------------------------------------------
        | 🟡 WARNING (Estoque médio / atenção)
        |--------------------------------------------------------------------------
        | Use para:
        | - Estoque baixo
        | - Avisos
        | - Situações que exigem atenção
        */
        warning: {
          50: "#fff9e6",
          100: "#fff2cc",
          200: "#ffe699",
          300: "#ffd966",
          400: "#ffcc33",
          500: "#ffbf00", // Principal
          600: "#cc9900",
          700: "#997300",
          800: "#664d00",
          900: "#332600",
        },

        /*
        |--------------------------------------------------------------------------
        | 🔴 DANGER (Erro / Crítico)
        |--------------------------------------------------------------------------
        | Use para:
        | - Produto esgotado
        | - Exclusão
        | - Ações irreversíveis
        */
        danger: {
          50: "#ffe6e6",
          100: "#ffcccc",
          200: "#ff9999",
          300: "#ff6666",
          400: "#ff3333",
          500: "#e60000", // Principal
          600: "#b30000",
          700: "#800000",
          800: "#660000",
          900: "#330000",
        },

        /*
        |--------------------------------------------------------------------------
        | ⚫ NEUTRAL (Base do sistema)
        |--------------------------------------------------------------------------
        | Use para:
        | - Background
        | - Sidebar
        | - Cards
        | - Tabelas
        | Baseado em Slate para visual moderno.
        */
        neutral: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
    },
  },

  plugins: [],
};