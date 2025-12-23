export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  text: {
    primary: string;
    secondary: string;
  };
  card: {
    background: string;
    border: string;
  };
  border: string;
  primary: string;
  danger: string;
  icon: string;
  
  gradient: {
    fuchsia: string;
    purple: string;
    indigo: string;
  };
  
  glass: {
    light: string;
    dark: string;
    border: string;
  };
  
  neon: {
    fuchsia: string;
    purple: string;
  };
  
  status: {
    online: string;
    offline: string;
    expired: string;
  };
}

export const lightColors: ThemeColors = {
  background: "#ffffff",
  backgroundSecondary: "#fafafa",
  text: {
    primary: "#0F172A",
    secondary: "#64748B",
  },
  card: {
    background: "#F0F9FF",
    border: "#E0F2FE",
  },
  border: "#E0F2FE",
  primary: "#0EA5E9",
  danger: "#dc3545",
  icon: "#0F172A",
  gradient: {
    fuchsia: "#06B6D4",
    purple: "#0EA5E9",
    indigo: "#0284C7",
  },
  glass: {
    light: "rgba(14, 165, 233, 0.05)",
    dark: "rgba(255, 255, 255, 0.05)",
    border: "rgba(14, 165, 233, 0.1)",
  },
  neon: {
    fuchsia: "rgba(6, 182, 212, 0.3)",
    purple: "rgba(14, 165, 233, 0.5)",
  },
  status: {
    online: "#10b981",
    offline: "#ef4444",
    expired: "#dc2626",
  },
};

export const darkColors: ThemeColors = {
  background: "#000000",
  backgroundSecondary: "#1a1a1a",
  text: {
    primary: "#ffffff",
    secondary: "#a0a0a0",
  },
  card: {
    background: "#1E293B",
    border: "#334155",
  },
  border: "#334155",
  primary: "#38BDF8",
  danger: "#FF453A",
  icon: "#ffffff",
  gradient: {
    fuchsia: "#22D3EE",
    purple: "#38BDF8",
    indigo: "#0EA5E9",
  },
  glass: {
    light: "rgba(56, 189, 248, 0.1)",
    dark: "rgba(255, 255, 255, 0.1)",
    border: "rgba(56, 189, 248, 0.2)",
  },
  neon: {
    fuchsia: "rgba(34, 211, 238, 0.3)",
    purple: "rgba(56, 189, 248, 0.5)",
  },
  status: {
    online: "#10b981",
    offline: "#ef4444",
    expired: "#dc2626",
  },
};
