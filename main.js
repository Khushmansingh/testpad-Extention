/**
 * Custom TestPad Panel — Unencoded Content Script
 * Target: https://course.testpad.chitkara.edu.in/*
 *
 * Inspired by the Neo-Brutalist Custom Forum Panel:
 * - Floating yellow gear button (#tp-settings-btn) + extension toolbar toggle
 * - Neo-brutalist modal (#tp-modal) with General, Layout, and Themes tabs
 * - 90+ Google Fonts, 47 Theme presets, and TestPad layout controls
 */
(() => {
  "use strict";

  const STORAGE_KEY = "testpadPanelSettingsV1";

  const FONTS = [
    "Default",
    "Abel", "Alegreya", "Amatic SC", "Anton", "Architects Daughter", "Arvo", "Asap", "Audiowide",
    "Bangers", "Barlow", "Bebas Neue", "Bitter", "Cabin", "Cairo", "Cardo", "Catamaran",
    "Chakra Petch", "Cinzel", "Comfortaa", "Courgette", "Creepster", "Crimson Text", "Cuprum",
    "DM Sans", "Dancing Script", "Domine", "Dosis", "Exo 2", "Fira Sans", "Fjalla One",
    "Fredoka One", "Great Vibes", "Gruppo", "Heebo", "Hind", "IBM Plex Mono", "Inconsolata",
    "Indie Flower", "Inter", "Josefin Sans", "Jura", "Kanit", "Karla", "Khand", "Lato",
    "Libre Baskerville", "Lobster", "Lora", "Maven Pro", "Merriweather", "Michroma", "Monoton",
    "Montserrat", "Mukta", "Mulish", "Nanum Gothic", "Nunito", "Old Standard TT", "Open Sans",
    "Orbitron", "Oswald", "Oxygen", "PT Sans", "Pacifico", "Patua One", "Permanent Marker",
    "Playfair Display", "Poppins", "Press Start 2P", "Quicksand", "Rajdhani", "Raleway",
    "Righteous", "Roboto", "Rubik", "Russo One", "Sacramento", "Saira", "Satisfy",
    "Shadows Into Light", "Signika", "Source Code Pro", "Space Mono", "Special Elite",
    "Syncopate", "Teko", "Titillium Web", "Ubuntu", "Varela Round", "Vollkorn", "Work Sans"
  ];

  const THEMES = {
    "Site Default": null,
    "Default Dark": {
      bg: "#121212", textMain: "#b4baf0", textSec: "#E4E6EB", accent: "#252843",
      cardBg: "#2A2C3C", tableHeader: "#3A3E59", tableInner: "#1E202E", button: "#9ea5dc",
      cheater: "#FF0000", pending: "#FFBA00", keyword: "#89CFF0"
    },
    "Pure Black": {
      bg: "#000000", textMain: "#ffffff", textSec: "#d4d4d4", accent: "#222222",
      cardBg: "#0f0f0f", tableHeader: "#262626", tableInner: "#000000", button: "#ffffff",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#00ffff"
    },
    "Pastel Marshmallow": {
      bg: "#fff0f5", textMain: "#a3185b", textSec: "#4a3340", accent: "#ffb7b2",
      cardBg: "#ffffff", tableHeader: "#ffdac1", tableInner: "#fff5f8", button: "#d94f6d",
      cheater: "#ff0000", pending: "#ffb7b2", keyword: "#ff69b4"
    },
    "Pastel Baby Blue": {
      bg: "#f0f8ff", textMain: "#1b5583", textSec: "#2d4356", accent: "#abcdef",
      cardBg: "#ffffff", tableHeader: "#d4f1f4", tableInner: "#f5faff", button: "#3b82b6",
      cheater: "#ff6b6b", pending: "#ffd93d", keyword: "#7faac9"
    },
    "Pastel Mint": {
      bg: "#f5fffa", textMain: "#156e35", textSec: "#284734", accent: "#bdfcc9",
      cardBg: "#ffffff", tableHeader: "#d0f0c0", tableInner: "#f5fffa", button: "#2e9e5b",
      cheater: "#ff6961", pending: "#fdfd96", keyword: "#77dd77"
    },
    "Pastel Lavender": {
      bg: "#f3e5f5", textMain: "#6a1b9a", textSec: "#3d2847", accent: "#e1bee7",
      cardBg: "#ffffff", tableHeader: "#e1bee7", tableInner: "#f9f2fb", button: "#8e24aa",
      cheater: "#e57373", pending: "#fff176", keyword: "#ba68c8"
    },
    "Pastel Peach": {
      bg: "#fff5ee", textMain: "#a63a17", textSec: "#4a352a", accent: "#ffccbc",
      cardBg: "#ffffff", tableHeader: "#ffccbc", tableInner: "#fff8f3", button: "#d8643a",
      cheater: "#ff5252", pending: "#ffe082", keyword: "#ffab91"
    },
    "Pastel Lemon": {
      bg: "#fffff0", textMain: "#7a5e00", textSec: "#453d1e", accent: "#fff59d",
      cardBg: "#ffffff", tableHeader: "#fff59d", tableInner: "#fffff5", button: "#c79a00",
      cheater: "#ef5350", pending: "#ffee58", keyword: "#fbc02d"
    },
    "Pastel Lilac": {
      bg: "#f8f0fc", textMain: "#512da8", textSec: "#372b4d", accent: "#d1c4e9",
      cardBg: "#ffffff", tableHeader: "#d1c4e9", tableInner: "#faf5fe", button: "#673ab7",
      cheater: "#e53935", pending: "#fff59d", keyword: "#7e57c2"
    },
    "Pastel Aqua": {
      bg: "#e0f7fa", textMain: "#006978", textSec: "#1c454d", accent: "#b2ebf2",
      cardBg: "#ffffff", tableHeader: "#b2ebf2", tableInner: "#ecfbfd", button: "#00838f",
      cheater: "#ff1744", pending: "#ffe082", keyword: "#00bcd4"
    },
    "Pastel Rose": {
      bg: "#ffebee", textMain: "#9e1c2b", textSec: "#4a282c", accent: "#ffcdd2",
      cardBg: "#ffffff", tableHeader: "#ffcdd2", tableInner: "#fff4f6", button: "#c62828",
      cheater: "#d32f2f", pending: "#ffca28", keyword: "#e57373"
    },
    "Pastel Beige": {
      bg: "#f5f5dc", textMain: "#5d4037", textSec: "#3e2723", accent: "#d7ccc8",
      cardBg: "#ffffff", tableHeader: "#d7ccc8", tableInner: "#f9f9ea", button: "#6d4c41",
      cheater: "#8d6e63", pending: "#ffcc80", keyword: "#795548"
    },
    "Dracula": {
      bg: "#282a36", textMain: "#cfa9ff", textSec: "#f8f8f2", accent: "#44475a",
      cardBg: "#343746", tableHeader: "#44475a", tableInner: "#282a36", button: "#ff79c6",
      cheater: "#ff5555", pending: "#f1fa8c", keyword: "#8be9fd"
    },
    "Nord": {
      bg: "#2e3440", textMain: "#88c0d0", textSec: "#eceff4", accent: "#4c566a",
      cardBg: "#3b4252", tableHeader: "#434c5e", tableInner: "#2e3440", button: "#5e81ac",
      cheater: "#bf616a", pending: "#ebcb8b", keyword: "#a3be8c"
    },
    "Monokai": {
      bg: "#272822", textMain: "#a6e22e", textSec: "#f8f8f2", accent: "#3e3d32",
      cardBg: "#383830", tableHeader: "#49483e", tableInner: "#272822", button: "#f92672",
      cheater: "#f92672", pending: "#e6db74", keyword: "#66d9ef"
    },
    "Cyberpunk 2077": {
      bg: "#0b0b0b", textMain: "#fcee0a", textSec: "#00f0ff", accent: "#4b00b5",
      cardBg: "#14002e", tableHeader: "#8a0024", tableInner: "#10002b", button: "#fcee0a",
      cheater: "#ff003c", pending: "#00f0ff", keyword: "#ffffff"
    },
    "Vaporwave": {
      bg: "#2b213a", textMain: "#ff85d5", textSec: "#72f1ff", accent: "#241734",
      cardBg: "#241734", tableHeader: "#5c2a7a", tableInner: "#2b213a", button: "#fffb96",
      cheater: "#ff71ce", pending: "#05ffa1", keyword: "#01cdfe"
    },
    "Outrun": {
      bg: "#090033", textMain: "#ff4da6", textSec: "#00e5ff", accent: "#240046",
      cardBg: "#10002b", tableHeader: "#540d6e", tableInner: "#10002b", button: "#ffd000",
      cheater: "#ff007f", pending: "#7b2cbf", keyword: "#00e5ff"
    },
    "Matrix": {
      bg: "#000000", textMain: "#00ff41", textSec: "#39d353", accent: "#003b00",
      cardBg: "#051405", tableHeader: "#004d00", tableInner: "#020d04", button: "#00ff41",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#ffffff"
    },
    "Solarized Dark": {
      bg: "#002b36", textMain: "#b5c7c9", textSec: "#93a1a1", accent: "#073642",
      cardBg: "#073642", tableHeader: "#0d4654", tableInner: "#002b36", button: "#2aa198",
      cheater: "#dc322f", pending: "#b58900", keyword: "#268bd2"
    },
    "Solarized Light": {
      bg: "#fdf6e3", textMain: "#2b4750", textSec: "#465a61", accent: "#eee8d5",
      cardBg: "#eee8d5", tableHeader: "#d8d1be", tableInner: "#fdf6e3", button: "#268bd2",
      cheater: "#dc322f", pending: "#b58900", keyword: "#859900"
    },
    "GitHub Dark": {
      bg: "#0d1117", textMain: "#c9d1d9", textSec: "#b1bac4", accent: "#161b22",
      cardBg: "#161b22", tableHeader: "#21262d", tableInner: "#0d1117", button: "#58a6ff",
      cheater: "#f85149", pending: "#d29922", keyword: "#58a6ff"
    },
    "Atom One Dark": {
      bg: "#282c34", textMain: "#e5c07b", textSec: "#cbd2dc", accent: "#3e4451",
      cardBg: "#21252b", tableHeader: "#333842", tableInner: "#282c34", button: "#61afef",
      cheater: "#e06c75", pending: "#e5c07b", keyword: "#98c379"
    },
    "Sublime": {
      bg: "#171717", textMain: "#f8f8f2", textSec: "#d8d6cf", accent: "#272822",
      cardBg: "#272822", tableHeader: "#3c3b34", tableInner: "#171717", button: "#f92672",
      cheater: "#f92672", pending: "#e6db74", keyword: "#66d9ef"
    },
    "VS Code": {
      bg: "#1e1e1e", textMain: "#4fc1ff", textSec: "#d4d4d4", accent: "#005a9e",
      cardBg: "#252526", tableHeader: "#333333", tableInner: "#1e1e1e", button: "#0e639c",
      cheater: "#f48771", pending: "#cca700", keyword: "#569cd6"
    },
    "Discord": {
      bg: "#36393f", textMain: "#ffffff", textSec: "#dcddde", accent: "#202225",
      cardBg: "#2f3136", tableHeader: "#292b2f", tableInner: "#36393f", button: "#5865f2",
      cheater: "#ed4245", pending: "#fee75c", keyword: "#5865f2"
    },
    "Twitter Dim": {
      bg: "#15202b", textMain: "#ffffff", textSec: "#c8d4df", accent: "#192734",
      cardBg: "#192734", tableHeader: "#22303c", tableInner: "#15202b", button: "#1da1f2",
      cheater: "#e0245e", pending: "#ffad1f", keyword: "#1da1f2"
    },
    "Spotify": {
      bg: "#121212", textMain: "#1ed760", textSec: "#d4d4d4", accent: "#282828",
      cardBg: "#181818", tableHeader: "#242424", tableInner: "#121212", button: "#1db954",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#ffffff"
    },
    "YouTube Dark": {
      bg: "#0f0f0f", textMain: "#ffffff", textSec: "#d4d4d4", accent: "#272727",
      cardBg: "#272727", tableHeader: "#333333", tableInner: "#0f0f0f", button: "#ff0000",
      cheater: "#ff0000", pending: "#ffcc00", keyword: "#3ea6ff"
    },
    "Facebook Dark": {
      bg: "#18191a", textMain: "#e4e6eb", textSec: "#c9ccd1", accent: "#242526",
      cardBg: "#242526", tableHeader: "#3a3b3c", tableInner: "#18191a", button: "#2d88ff",
      cheater: "#ff0000", pending: "#ffcc00", keyword: "#2d88ff"
    },
    "Forest": {
      bg: "#0D1F18", textMain: "#95D5B2", textSec: "#D8F3DC", accent: "#2D6A4F",
      cardBg: "#1B4332", tableHeader: "#245740", tableInner: "#1B4332", button: "#52B788",
      cheater: "#D00000", pending: "#FFB703", keyword: "#B7E4C7"
    },
    "Deep Ocean": {
      bg: "#001B2E", textMain: "#72DDF7", textSec: "#CAF0F8", accent: "#023E8A",
      cardBg: "#002845", tableHeader: "#004e7c", tableInner: "#002845", button: "#0096C7",
      cheater: "#FF4D6D", pending: "#FF9E00", keyword: "#ADE8F4"
    },
    "Sky Blue": {
      bg: "#f0f8ff", textMain: "#164e78", textSec: "#1f3a52", accent: "#b0e0e6",
      cardBg: "#ffffff", tableHeader: "#cdebf0", tableInner: "#f5faff", button: "#2b6cb0",
      cheater: "#ff4500", pending: "#ffd700", keyword: "#00bfff"
    },
    "Sunset": {
      bg: "#23001e", textMain: "#ff6699", textSec: "#ffd166", accent: "#46002b",
      cardBg: "#330026", tableHeader: "#5c0020", tableInner: "#23001e", button: "#ff0055",
      cheater: "#ff9000", pending: "#ffce00", keyword: "#00ccff"
    },
    "Autumn": {
      bg: "#261C15", textMain: "#f4b95a", textSec: "#FFF3B0", accent: "#5E3023",
      cardBg: "#422818", tableHeader: "#6b3d1e", tableInner: "#3A2618", button: "#D16014",
      cheater: "#9E2A2B", pending: "#E09F3E", keyword: "#335C67"
    },
    "Cherry Blossom": {
      bg: "#fff0f5", textMain: "#a31457", textSec: "#4a1f33", accent: "#ffc0cb",
      cardBg: "#ffffff", tableHeader: "#ffd4dc", tableInner: "#fff5f8", button: "#d81b60",
      cheater: "#c71585", pending: "#ff69b4", keyword: "#db7093"
    },
    "Royal Purple": {
      bg: "#1a002b", textMain: "#c084fc", textSec: "#e9d5ff", accent: "#2d004d",
      cardBg: "#33004d", tableHeader: "#400066", tableInner: "#1a002b", button: "#9966cc",
      cheater: "#ff0000", pending: "#ffa500", keyword: "#da70d6"
    },
    "Gold Luxury": {
      bg: "#1c1c1c", textMain: "#ffd700", textSec: "#f5e396", accent: "#333333",
      cardBg: "#2b2b2b", tableHeader: "#3d3d3d", tableInner: "#1c1c1c", button: "#ffd700",
      cheater: "#cc0000", pending: "#ffaa00", keyword: "#ffffff"
    },
    "Ruby": {
      bg: "#2b0000", textMain: "#ff6b9d", textSec: "#ffd6de", accent: "#4d0000",
      cardBg: "#400000", tableHeader: "#590000", tableInner: "#2b0000", button: "#e0115f",
      cheater: "#ff0000", pending: "#ffa07a", keyword: "#ff69b4"
    },
    "Sapphire": {
      bg: "#00002b", textMain: "#60a5fa", textSec: "#dbeafe", accent: "#00004d",
      cardBg: "#000040", tableHeader: "#000066", tableInner: "#00002b", button: "#2563eb",
      cheater: "#ff6347", pending: "#ffd700", keyword: "#00bfff"
    },
    "Emerald": {
      bg: "#002b20", textMain: "#6ee7b7", textSec: "#d1fae5", accent: "#004d38",
      cardBg: "#003326", tableHeader: "#005940", tableInner: "#002b20", button: "#10b981",
      cheater: "#ff4500", pending: "#ffd700", keyword: "#00fa9a"
    },
    "Carbon Fiber": {
      bg: "#111111", textMain: "#f3f4f6", textSec: "#d1d5db", accent: "#262626",
      cardBg: "#1a1a1a", tableHeader: "#2e2e2e", tableInner: "#111111", button: "#525252",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#00ff00"
    },
    "Concrete": {
      bg: "#2c3e50", textMain: "#ecf0f1", textSec: "#d5dbdb", accent: "#34495e",
      cardBg: "#34495e", tableHeader: "#465c71", tableInner: "#2c3e50", button: "#7f8c8d",
      cheater: "#e74c3c", pending: "#f1c40f", keyword: "#3498db"
    },
    "Paper": {
      bg: "#f4f1ea", textMain: "#1f1f1f", textSec: "#3d3d3d", accent: "#d8d3c8",
      cardBg: "#ffffff", tableHeader: "#e2ddd2", tableInner: "#f4f1ea", button: "#8b4513",
      cheater: "#8b0000", pending: "#b8860b", keyword: "#2f4f4f"
    },
    "Coffee": {
      bg: "#261a15", textMain: "#e6b88a", textSec: "#fefae0", accent: "#4f3325",
      cardBg: "#38251d", tableHeader: "#5c3d2e", tableInner: "#2e1f18", button: "#bc6c25",
      cheater: "#ae2012", pending: "#dda15e", keyword: "#faedcd"
    },
    "Chocolate": {
      bg: "#1a1110", textMain: "#f4e1d2", textSec: "#e6c2a8", accent: "#3c2a21",
      cardBg: "#2b1e1a", tableHeader: "#4d362b", tableInner: "#1a1110", button: "#8b5e3c",
      cheater: "#a63c3c", pending: "#d4a373", keyword: "#e6c2a8"
    },
    "Cream": {
      bg: "#fdfbf7", textMain: "#2b2826", textSec: "#4a4643", accent: "#e6e2dd",
      cardBg: "#ffffff", tableHeader: "#ede8e1", tableInner: "#fdfbf7", button: "#8c7f70",
      cheater: "#c23b22", pending: "#f39c12", keyword: "#2980b9"
    },
    "Sandstorm": {
      bg: "#e6d8b5", textMain: "#3e2723", textSec: "#4e342e", accent: "#d2b48c",
      cardBg: "#f2e8cf", tableHeader: "#d8c39e", tableInner: "#e6d8b5", button: "#5c4033",
      cheater: "#800000", pending: "#d2691e", keyword: "#fff8dc"
    },
    "Firewatch": {
      bg: "#2d1b2e", textMain: "#ff9e8a", textSec: "#ffffff", accent: "#7a2330",
      cardBg: "#4a2040", tableHeader: "#7a2330", tableInner: "#2d1b2e", button: "#ff7e67",
      cheater: "#ff0000", pending: "#ffcc00", keyword: "#4ecdc4"
    },
    "Midnight": {
      bg: "#0a0a0a", textMain: "#9d80ff", textSec: "#cbd5e1", accent: "#16161a",
      cardBg: "#16161a", tableHeader: "#242629", tableInner: "#121217", button: "#7f5af0",
      cheater: "#ef4565", pending: "#f9c80e", keyword: "#2cb67d"
    },
    "Alien": {
      bg: "#001a00", textMain: "#4dff4d", textSec: "#80ff80", accent: "#003300",
      cardBg: "#002900", tableHeader: "#004d00", tableInner: "#001a00", button: "#00cc00",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#adff2f"
    },
    "Toxic": {
      bg: "#1a1a00", textMain: "#ffff4d", textSec: "#d9ff66", accent: "#333300",
      cardBg: "#292900", tableHeader: "#4d4d00", tableInner: "#1a1a00", button: "#e6e600",
      cheater: "#ff0000", pending: "#ffa500", keyword: "#7fff00"
    },
    "High Contrast": {
      bg: "#000000", textMain: "#ffffff", textSec: "#ffff00", accent: "#1a1a1a",
      cardBg: "#000000", tableHeader: "#262626", tableInner: "#000000", button: "#00ffff",
      cheater: "#ff00ff", pending: "#ffff00", keyword: "#00ff00"
    },
    "Minimal Dark": {
      bg: "#111111", textMain: "#eeeeee", textSec: "#cccccc", accent: "#222222",
      cardBg: "#181818", tableHeader: "#2c2c2c", tableInner: "#181818", button: "#444444",
      cheater: "#ff4444", pending: "#ffbb33", keyword: "#33b5e5"
    },
    "Minimal Light": {
      bg: "#ffffff", textMain: "#1f1f1f", textSec: "#444444", accent: "#f0f0f0",
      cardBg: "#ffffff", tableHeader: "#e5e5e5", tableInner: "#ffffff", button: "#111111",
      cheater: "#ff0000", pending: "#ffa500", keyword: "#0000ff"
    },
    "Blueprint": {
      bg: "#003366", textMain: "#ffffff", textSec: "#e0f2fe", accent: "#004488",
      cardBg: "#004488", tableHeader: "#0055aa", tableInner: "#003366", button: "#ffffff",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#87ceeb"
    },
    "Terminal": {
      bg: "#000000", textMain: "#00ff00", textSec: "#4dff4d", accent: "#002200",
      cardBg: "#001100", tableHeader: "#003300", tableInner: "#000000", button: "#00ff00",
      cheater: "#ff0000", pending: "#ffff00", keyword: "#00ff00"
    },
    "Gameboy": {
      bg: "#9bbc0f", textMain: "#0f380f", textSec: "#0f380f", accent: "#8bac0f",
      cardBg: "#8bac0f", tableHeader: "#8bac0f", tableInner: "#9bbc0f", button: "#0f380f",
      cheater: "#0f380f", pending: "#306230", keyword: "#0f380f"
    }
  };

  const DEFAULT_SETTINGS = {
    selectedFont: "Default",
    selectedTheme: "Site Default",
    colors: null,
    layout: {
      maxWidth: "default",
      sidebarMode: "default",
      headerMode: "default",
      splitView: "default",
      cardPadding: "default",
      hideFooter: false,
      hideBreadcrumbs: false,
      hideBanners: false
    },
    effects: {
      borderRadius: "8px",
      borderWidth: "1px",
      blurStrength: "0px"
    }
  };

  function loadSettings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_SETTINGS);
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
        layout: { ...DEFAULT_SETTINGS.layout, ...(parsed.layout || {}) },
        effects: { ...DEFAULT_SETTINGS.effects, ...(parsed.effects || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_SETTINGS);
    }
  }

  let settings = loadSettings();

  function injectStyleTag(id, cssText) {
    const head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return;
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("style");
      el.id = id;
      head.appendChild(el);
    }
    el.textContent = cssText;
  }

  function loadFontAwesome() {
    if (document.getElementById("tp-fa-css")) return;
    const link = document.createElement("link");
    link.id = "tp-fa-css";
    link.rel = "stylesheet";
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css";
    (document.head || document.documentElement).appendChild(link);
  }

  function loadGoogleFont(fontName) {
    const id = "tp-google-font";
    let link = document.getElementById(id);
    if (!fontName || fontName === "Default") {
      if (link) link.remove();
      return;
    }
    if (!link) {
      link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      (document.head || document.documentElement).appendChild(link);
    }
    link.href =
      "https://fonts.googleapis.com/css2?family=" +
      encodeURIComponent(fontName).replace(/%20/g, "+") +
      "&display=swap";
  }

  function hexToRgba(hex, alpha) {
    if (!hex || typeof hex !== "string") return `rgba(36,37,38,${alpha})`;
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    } else if (hex.length === 7) {
      r = parseInt(hex.slice(1, 3), 16);
      g = parseInt(hex.slice(3, 5), 16);
      b = parseInt(hex.slice(5, 7), 16);
    }
    return `rgba(${r},${g},${b},${alpha})`;
  }

  function parseRgbColor(cssColor) {
    if (!cssColor || typeof cssColor !== "string") return null;
    const match = cssColor.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
    if (!match) return null;
    return {
      r: Number(match[1]),
      g: Number(match[2]),
      b: Number(match[3]),
      a: match[4] !== undefined ? Number(match[4]) : 1
    };
  }

  function relativeLuminance(r, g, b) {
    const channels = [r, g, b].map((c) => {
      const v = c / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function readableTextColor(hex) {
    if (!hex || typeof hex !== "string" || !/^#[\da-f]{6}$/i.test(hex)) return "#ffffff";
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return relativeLuminance(r, g, b) > 0.179 ? "#111111" : "#ffffff";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Injects the Neo-Brutalist styles for the floating button and modal UI,
   * matching the reference project's exact visual style.
   */
  function injectModalStyles() {
    injectStyleTag("tp-modal-styles", `
      #tp-settings-btn .fa,
      #tp-modal-overlay .fa,
      #tp-modal-overlay .fas,
      #tp-modal-overlay .far,
      #tp-modal-overlay .fab {
        font-family: "Font Awesome 6 Free", "Font Awesome 5 Free", FontAwesome !important;
      }

      #tp-settings-btn {
        position: fixed;
        bottom: max(72px, calc(env(safe-area-inset-bottom) + 56px));
        right: max(16px, env(safe-area-inset-right));
        width: 48px;
        height: 48px;
        padding: 0;
        border-radius: 0px;
        background: #FFE500;
        color: #000000;
        border: 3px solid #000000;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        line-height: 1;
        appearance: none;
        cursor: pointer;
        z-index: 2147483645;
        box-shadow: 4px 4px 0px #000000;
        transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
      }
      #tp-settings-btn:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0px #000000;
        background: #B8FF00;
      }
      #tp-settings-btn:active {
        transform: translate(2px, 2px);
        box-shadow: 2px 2px 0px #000000;
      }

      #tp-modal-overlay {
        position: fixed;
        inset: 0;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.72);
        z-index: 2147483647;
        display: none;
        align-items: center;
        justify-content: center;
        padding: max(12px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) max(12px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
        overflow: auto;
        overscroll-behavior: contain;
      }

      #tp-modal {
        box-sizing: border-box;
        width: min(820px, 100%);
        max-width: 100%;
        height: min(620px, calc(100dvh - 24px));
        max-height: calc(100dvh - 24px);
        background: #141418;
        color: #f5f5f5;
        border: 4px solid #FFE500;
        border-radius: 0px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 10px 10px 0px #000000;
        font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      }
      #tp-modal * {
        box-sizing: border-box;
      }
      @supports not (height: 100dvh) {
        #tp-modal { height: min(620px, calc(100vh - 24px)); max-height: calc(100vh - 24px); }
      }

      .tp-modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 20px;
        background: #FFE500;
        border-bottom: 3px solid #000000;
      }
      .tp-modal-header h3 {
        margin: 0;
        font-size: 17px;
        font-weight: 900;
        color: #000000 !important;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      #tp-close-btn {
        width: 34px;
        height: 34px;
        background: #FF6B6B !important;
        color: #000000 !important;
        border: 3px solid #000000 !important;
        border-radius: 0px;
        font-size: 16px;
        font-weight: 900;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 3px 3px 0px #000000;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      #tp-close-btn:hover {
        transform: translate(-1px, -1px);
        box-shadow: 4px 4px 0px #000000;
      }
      #tp-close-btn:active {
        transform: translate(2px, 2px);
        box-shadow: 1px 1px 0px #000000;
      }

      .tp-modal-body {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        min-width: 0;
        overflow: hidden;
      }

      .tp-tabs-bar {
        display: flex;
        flex-wrap: wrap;
        flex: 0 0 auto;
        min-width: 0;
        gap: 10px;
        padding: 12px 20px;
        background: #1B1B22;
        border-bottom: 3px solid #000000;
      }

      .tp-tab-btn {
        background: #24242D;
        border: 3px solid #000000;
        color: #F5F5F5 !important;
        padding: 8px 16px;
        border-radius: 0px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        box-shadow: 3px 3px 0px #000000;
        transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.1s ease;
      }
      .tp-tab-btn:hover {
        transform: translate(-1px, -1px);
        box-shadow: 4px 4px 0px #000000;
        background: #32323E;
      }
      .tp-tab-btn.active {
        background: #00E5FF;
        color: #000000 !important;
        transform: translate(1px, 1px);
        box-shadow: 2px 2px 0px #000000;
      }

      .tp-content {
        flex: 1;
        min-height: 0;
        min-width: 0;
        padding: 20px;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior: contain;
        background: #141418;
      }
      .tp-content::-webkit-scrollbar {
        width: 10px;
      }
      .tp-content::-webkit-scrollbar-track {
        background: #1B1B22;
        border-left: 2px solid #000000;
      }
      .tp-content::-webkit-scrollbar-thumb {
        background: #FFE500;
        border: 2px solid #000000;
      }

      .tp-tab-content {
        display: none;
      }
      .tp-tab-content.active {
        display: block;
      }

      .tp-form-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px 18px;
      }
      .tp-form-grid > *, .tp-form-group { min-width: 0; }
      .tp-form-grid .tp-form-group { margin-bottom: 0; }
      @media (max-width: 680px) {
        .tp-form-grid {
          grid-template-columns: 1fr;
        }
        #tp-modal { border-width: 3px; }
        .tp-modal-header, .tp-modal-footer { padding-left: 12px; padding-right: 12px; }
        .tp-tabs-bar { gap: 7px; padding: 10px 12px; }
        .tp-tab-btn { padding: 8px 11px; }
        .tp-content { padding: 14px 12px; }
        .tp-themes-grid { grid-template-columns: repeat(auto-fill, minmax(min(140px, 100%), 1fr)); }
      }
      @media (max-width: 420px) {
        #tp-settings-btn { width: 46px; height: 46px; }
        #tp-modal-overlay { padding: 8px; }
        #tp-modal { height: calc(100dvh - 16px); max-height: calc(100dvh - 16px); }
        .tp-tabs-bar { gap: 6px; }
        .tp-tab-btn { flex: 1 1 auto; justify-content: center; padding: 8px; font-size: 10px; }
        .tp-modal-footer { align-items: stretch; flex-direction: column; gap: 10px; }
        .tp-btn { width: 100%; justify-content: center; }
      }

      .tp-form-group {
        margin-bottom: 14px;
      }
      .tp-form-group label {
        display: block;
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.4px;
        color: #F5F5F5 !important;
        margin-bottom: 6px;
      }

      .tp-input {
        width: 100%;
        min-width: 0;
        min-height: 40px;
        padding: 9px 12px;
        background: #1E1E26 !important;
        color: #FFFFFF !important;
        border: 3px solid #000000 !important;
        border-radius: 0px !important;
        font-size: 13px;
        font-weight: 600;
        outline: none;
        box-shadow: 3px 3px 0px #000000;
      }
      .tp-input:focus {
        background: #262632 !important;
        border-color: #00E5FF !important;
      }

      .tp-check-row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        background: #1E1E26;
        border: 3px solid #000000;
        box-shadow: 3px 3px 0px #000000;
        cursor: pointer;
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        color: #F5F5F5;
      }
      .tp-check-row input[type="checkbox"] {
        width: 16px;
        height: 16px;
        accent-color: #FFE500;
        cursor: pointer;
        flex: 0 0 auto;
      }

      .tp-themes-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
        gap: 12px;
      }
      .theme-btn {
        background: #1E1E26;
        border: 3px solid #000000;
        border-radius: 0px;
        padding: 12px 10px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 800;
        color: #F5F5F5 !important;
        text-align: center;
        min-height: 72px;
        overflow-wrap: anywhere;
        box-shadow: 4px 4px 0px #000000;
        transition: transform 0.1s ease, box-shadow 0.1s ease, background 0.1s ease;
      }
      .theme-btn:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0px #000000;
        background: #2A2A36;
      }
      .theme-btn.selected {
        background: #B8FF00;
        color: #000000 !important;
        transform: translate(1px, 1px);
        box-shadow: 2px 2px 0px #000000;
      }
      .theme-preview {
        display: flex;
        justify-content: center;
        gap: 6px;
        margin-bottom: 8px;
      }
      .tp-c {
        width: 18px;
        height: 18px;
        border-radius: 0px;
        border: 2px solid #000000;
      }

      .tp-modal-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        flex: 0 0 auto;
        padding: 14px 20px;
        background: #1B1B22;
        border-top: 3px solid #000000;
      }
      .tp-btn {
        padding: 10px 18px;
        border: 3px solid #000000;
        border-radius: 0px;
        font-size: 13px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        cursor: pointer;
        display: inline-flex;
        justify-content: center;
        min-height: 42px;
        align-items: center;
        gap: 8px;
        box-shadow: 4px 4px 0px #000000;
        transition: transform 0.1s ease, box-shadow 0.1s ease;
      }
      .tp-btn:hover {
        transform: translate(-2px, -2px);
        box-shadow: 6px 6px 0px #000000;
      }
      .tp-btn:active {
        transform: translate(2px, 2px);
        box-shadow: 1px 1px 0px #000000;
      }
      .tp-btn-reset {
        background: #FF6B6B;
        color: #000000 !important;
      }
      .tp-btn-save {
        background: #B8FF00;
        color: #000000 !important;
      }
    `);
  }

  /**
   * Applies the active font, layout overrides, and theme colors to TestPad.
   */
  function applySiteThemeAndLayout() {
    const notUI = ":not(#tp-settings-btn):not(#tp-modal-overlay):not(#tp-modal-overlay *)";
    const topHeaderSel = "body > header, #header, #page-header, #top-header, [role='banner'], nav.navbar, .navbar, .topbar, .top-header, .app-header";
    const cssParts = [];

    // 1. Font override
    if (settings.selectedFont && settings.selectedFont !== "Default") {
      cssParts.push(`
        body${notUI},
        body *:not(code):not(pre):not(.CodeMirror):not(.CodeMirror *):not(.ace_editor):not(.ace_editor *):not(.monaco-editor):not(.monaco-editor *):not(.fa):not(.fas):not(.far):not(.fab):not(.material-icons):not(.material-symbols-rounded)${notUI} {
          font-family: '${settings.selectedFont}', sans-serif !important;
        }
      `);
    }

    // 2. Layout: Max Width
    const l = settings.layout;
    if (l.maxWidth && l.maxWidth !== "default") {
      cssParts.push(`
        main, .container, .container-fluid, .main-content, .content-wrapper, .page-content {
          width: 100% !important;
          max-width: ${l.maxWidth} !important;
          margin-left: auto !important;
          margin-right: auto !important;
        }
      `);
    }

    // 3. Layout: Sidebar
    const sidebarSel = "#leftBarOptionsContainer, #fileListContainer, aside, .sidebar, .side-nav, .sidenav, .left-panel, .course-sidebar, [class*='sidebar']";
    if (l.sidebarMode === "hidden") {
      cssParts.push(`
        ${sidebarSel} { display: none !important; }
        .page-layout, #main-outter-body, main, .main-content, .content-wrapper, .page-content {
          margin-left: 0 !important;
          padding-left: 0 !important;
          width: 100% !important;
        }
      `);
    } else if (l.sidebarMode === "compact") {
      cssParts.push(`
        #fileListContainer, aside, .sidebar, .side-nav, .sidenav, .left-panel, .course-sidebar {
          flex: 0 0 200px !important;
          width: 200px !important;
          min-width: 200px !important;
          max-width: 200px !important;
        }
      `);
    }

    // 4. Layout: Header / Navbar
    const headerSel = topHeaderSel;
    if (l.headerMode === "hidden") {
      cssParts.push(`
        ${headerSel} { display: none !important; }
        .page-layout { padding-top: 0 !important; margin-top: 0 !important; }
      `);
    } else if (l.headerMode === "sticky") {
      cssParts.push(`${headerSel} { position: sticky !important; top: 0 !important; z-index: 1000 !important; }`);
    } else if (l.headerMode === "compact") {
      cssParts.push(`${headerSel} { min-height: 44px !important; padding-top: 4px !important; padding-bottom: 4px !important; }`);
    }

    // 5. Layout: Problem / Editor Split View
    if (l.splitView === "horizontal") {
      cssParts.push(`
        .div-question-body-outter-container, .split-pane, .problem-workspace, .coding-container, .question-layout, .editor-layout {
          display: flex !important;
          flex-direction: row !important;
          align-items: stretch !important;
        }
      `);
    } else if (l.splitView === "vertical") {
      cssParts.push(`
        .div-question-body-outter-container, .split-pane, .problem-workspace, .coding-container, .question-layout, .editor-layout {
          display: flex !important;
          flex-direction: column !important;
          gap: 14px !important;
        }
        #scolll, #code-area, #console-option, .split-pane > *, .problem-workspace > *, .coding-container > * {
          width: 100% !important;
          max-width: 100% !important;
        }
        #question-code-separator { display: none !important; }
      `);
    }

    // 6. Layout: Card Padding
    if (l.cardPadding && l.cardPadding !== "default") {
      cssParts.push(`
        .card, .panel, .box, .question-card, .course-card, .module-card, .test-card {
          padding: ${l.cardPadding} !important;
        }
      `);
    }

    // 7. Layout: Hide Clutter
    if (l.hideFooter) {
      cssParts.push(`footer, .footer, .site-footer, .app-footer { display: none !important; }`);
    }
    if (l.hideBreadcrumbs) {
      cssParts.push(`.breadcrumb, .breadcrumbs, nav[aria-label="breadcrumb"] { display: none !important; }`);
    }
    if (l.hideBanners) {
      cssParts.push(`.announcement, .banner, .promo-banner, .alert-banner { display: none !important; }`);
    }

    // 8. Theme & Effects
    const c = settings.colors;
    const e = settings.effects;
    if (c) {
      const borderRule = `${e.borderWidth} solid ${c.accent}`;
      const radiusRule = e.borderRadius;
      let cardBgRule = c.cardBg;
      let blurRule = "";
      if (e.blurStrength !== "0px") {
        cardBgRule = hexToRgba(c.cardBg, 0.72);
        blurRule = `
          backdrop-filter: blur(${e.blurStrength}) !important;
          -webkit-backdrop-filter: blur(${e.blurStrength}) !important;
        `;
      }

      const isDarkAccent = readableTextColor(c.accent) === "#ffffff";
      const isDarkBg = readableTextColor(c.bg) === "#ffffff";

      cssParts.push(`
        html, body, .page-layout${notUI}, #main-outter-body${notUI}, .div-question-body-outter-container${notUI}, .div-question-container${notUI}, #question-container${notUI}, #code-area${notUI}, #fullscreen${notUI}, .output_code_section${notUI}, .attempted_code_area${notUI}, main${notUI}, .main-content${notUI}, .content-wrapper${notUI}, .page-content${notUI} {
          background-color: ${c.bg} !important;
          color: ${c.textSec} !important;
        }
        .page-layout .bg-white${notUI},
        .bg-white${notUI},
        .bg-light${notUI},
        .shadow-sm${notUI},
        .div-question-container nav${notUI},
        #nav-tab${notUI},
        #nav-question-tab.active${notUI},
        #nav-attempts-tab.active${notUI},
        #leftBarOptionsContainer${notUI},
        #leftBarOptionsContainer > div${notUI},
        #leftBarOptionsContainer > div:hover${notUI},
        #openSideFiles${notUI},
        #openSideFiles:hover${notUI},
        #openSideFiles.active${notUI},
        #leftBarOptionsContainer .img-1-container${notUI},
        #leftBarOptionsContainer .img-1-container:hover${notUI},
        #leftBarOptionsContainer .img-1-container.active${notUI},
        #fileListContainer${notUI},
        .fix-leftsidebar-main-heading${notUI},
        .left-side-bar-main-content-title${notUI},
        .left-side-bar-change-section-container${notUI},
        #progress-container${notUI},
        .next-prev-container${notUI},
        #main-body-header${notUI},
        #console-option${notUI},
        #consoleBox${notUI},
        .switch_container${notUI},
        #question-code-separator${notUI},
        .plus-nav-section${notUI} {
          background-image: none !important;
          background-color: ${cardBgRule} !important;
          color: ${c.textSec} !important;
          border-color: ${c.accent} !important;
        }
        p${notUI},
        li${notUI},
        label${notUI},
        small${notUI},
        .describe${notUI},
        .question-name${notUI},
        .next-prev-container a${notUI},
        .cstm-input-checkbox${notUI},
        .total-test-case-result-container p${notUI},
        .nav-link${notUI},
        .profile-display-name${notUI},
        .profile-role${notUI} {
          color: ${c.textSec} !important;
        }
        [style*="color: rgb(0, 0, 0)"]${notUI},
        [style*="color: rgb(33, 37, 41)"]${notUI},
        [style*="color: #000"]${notUI},
        [style*="color:#000"]${notUI},
        [style*="color: black"]${notUI},
        [style*="color: #333333"]${notUI} {
          color: ${c.textSec} !important;
        }
        [style*="background-color: rgb(255, 255, 255)"]${notUI},
        [style*="background-color: #fff" i]${notUI},
        [style*="background-color:#fff" i]${notUI},
        [style*="background-color: #fafafa" i]${notUI},
        [style*="background-color: white" i]${notUI},
        [style*="background: #fff" i]${notUI},
        [style*="background:#fff" i]${notUI},
        [style*="background: rgb(255, 255, 255)"]${notUI},
        [style*="background: white" i]${notUI} {
          background-color: ${cardBgRule} !important;
        }
        .div-question-body-outter-container > div:not(#question-code-separator)${notUI},
        .div-question-body-outter-container > section:not(#question-code-separator)${notUI},
        [class*="answer-container"]${notUI},
        [class*="answers-container"]${notUI},
        [class*="answer-area"]${notUI},
        [class*="answers-area"]${notUI},
        [class*="answer-section"]${notUI},
        [class*="output-question"]${notUI},
        [id*="answer-container"]${notUI},
        [id*="answers-container"]${notUI},
        [id*="answer-area"]${notUI},
        [id*="answers-area"]${notUI} {
          background-image: none !important;
          background-color: ${cardBgRule} !important;
          color: ${c.textSec} !important;
        }
        [class*="answer"] h1${notUI},
        [class*="answer"] h2${notUI},
        [class*="answer"] h3${notUI},
        [class*="answer"] h4${notUI},
        [class*="answer"] h5${notUI},
        [class*="answer"] h6${notUI},
        [class*="answer"] .title${notUI},
        [class*="answer"] .heading${notUI},
        [id*="answer"] h1${notUI},
        [id*="answer"] h2${notUI},
        [id*="answer"] h3${notUI},
        [id*="answer"] h4${notUI},
        [id*="answer"] h5${notUI},
        [id*="answer"] h6${notUI} {
          color: ${c.textMain} !important;
        }
        a${notUI} {
          color: ${c.textMain} !important;
          transition: opacity 0.2s;
        }
        a${notUI}:hover {
          opacity: 0.85;
        }
        h1${notUI}, h2${notUI}, h3${notUI}, h4${notUI}, h5${notUI}, h6${notUI}, #question-title${notUI} {
          color: ${c.textMain} !important;
        }
        ${topHeaderSel}, nav.navbar.bg-white${notUI}, .navbar .nav-item[style*="background: #fff"]${notUI}, footer${notUI}, .footer${notUI} {
          background-image: none !important;
          background-color: ${c.accent} !important;
          color: ${c.textSec} !important;
        }
        .navbar #navbarSidebar${notUI},
        .navbar .left-navbar${notUI},
        .navbar .plus-nav-section${notUI} {
          background-color: transparent !important;
          border-color: transparent !important;
        }
        .navbar .nav-item:hover${notUI},
        .navbar .nav-link:hover${notUI},
        .navbar .mobile-nav-link:hover${notUI},
        .navbar .nav-item.active${notUI},
        .plus-nav-section:hover${notUI},
        .square-dropdown:hover${notUI},
        .profile-dropdown:hover${notUI} {
          background-image: none !important;
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
        }
        .square-dropdown-img${notUI},
        .square-dropdown-img:hover${notUI},
        .square-dropdown:hover .square-dropdown-img${notUI} {
          background-image: none !important;
          background-color: transparent !important;
        }
        .course-card a:hover${notUI},
        [class*="course"] a:hover${notUI},
        [class*="module"] a:hover${notUI},
        [class*="tooltip"]:hover${notUI},
        .square-dropdown-item:hover${notUI},
        .plus-nav-dropdown-item:hover${notUI},
        .profile-dropdown-item:hover${notUI},
        .prev-question:hover${notUI},
        .next-question:hover${notUI},
        .rprt-prblm-btn:hover${notUI} {
          background-image: none !important;
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
          border-radius: ${radiusRule} !important;
        }
        .course-card a:hover${notUI},
        [class*="course"] a:hover${notUI},
        [class*="module"] a:hover${notUI},
        [class*="tooltip"]:hover${notUI},
        .square-dropdown-item:hover${notUI},
        .plus-nav-dropdown-item:hover${notUI},
        .profile-dropdown-item:hover${notUI},
        .prev-question:hover${notUI},
        .next-question:hover${notUI},
        .rprt-prblm-btn:hover${notUI} {
          background-image: none !important;
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
          border-radius: ${radiusRule} !important;
        }
        ${isDarkAccent ? `
        .navbar .link-img${notUI},
        .navbar .active-link-img${notUI},
        .navbar .square-dropdown-img img${notUI} {
          filter: brightness(0) invert(1) !important;
        }` : ""}
        ${isDarkBg ? `
        #leftBarOptionsContainer img${notUI},
        #doFullScreen img${notUI},
        #resetButton${notUI},
        .page-layout img[src*="/icons/"]:not(.logo):not(.social-icon)${notUI},
        .container-fluid img[src*="/icons/"]:not(.logo):not(.social-icon)${notUI} {
          filter: brightness(0) invert(1) !important;
        }
        ::-webkit-scrollbar-track {
          background: ${c.bg} !important;
        }
        ::-webkit-scrollbar-thumb {
          background: ${c.tableHeader} !important;
          border-radius: 6px;
        }` : ""}
        ${topHeaderSel} svg${notUI}, ${topHeaderSel} i${notUI} {
          color: ${c.textMain} !important;
        }
        ${topHeaderSel} svg path${notUI}, ${topHeaderSel} svg rect${notUI}, ${topHeaderSel} svg circle${notUI}, ${topHeaderSel} svg line${notUI}, ${topHeaderSel} svg polygon${notUI} {
          stroke: ${c.textMain} !important;
          fill: ${c.textMain} !important;
        }
        aside${notUI}, .sidebar${notUI}, .side-nav${notUI}, .sidenav${notUI},
        .card${notUI}, .panel${notUI}, .box${notUI}, .modal-content${notUI}, .modal-content-input-confirm${notUI}, .toast-alert-body${notUI}, .feedback-ballon${notUI}, dialog#progressDialog${notUI}, .share-div-container${notUI}, .calendar-sidebar${notUI}, .dropdown-menu${notUI},
        .question-card${notUI}, .course-card${notUI}, .module-card${notUI}, .test-card${notUI},
        .console-box-container${notUI}, .test-case-box-container${notUI},
        [class*="segment"]${notUI}, [class*="module"]${notUI}, [class*="course"]${notUI}, .sticky-top${notUI} {
          background-image: none !important;
          background-color: ${cardBgRule} !important;
          color: ${c.textSec} !important;
          border-color: ${c.accent} !important;
          ${blurRule}
        }
        [class*="tab"]${notUI},
        .nav-tabs .nav-link${notUI},
        .nav-tabs .nav-item${notUI} {
          background-color: transparent !important;
        }
        .fa-check${notUI},
        .fa-check-circle${notUI} {
          color: ${c.textMain} !important;
        }
        .rounded-circle${notUI},
        [class*="segment"] .circle${notUI},
        [class*="segment"] [class*="num"]${notUI},
        [class*="segment"] [class*="index"]${notUI},
        [class*="module"] .circle${notUI},
        [class*="module"] [class*="num"]${notUI},
        [class*="module"] [class*="index"]${notUI} {
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
        }
        .rounded-circle *${notUI},
        [class*="segment"] .circle *${notUI},
        [class*="module"] .circle *${notUI} {
          color: ${c.textMain} !important;
        }
        [class*="segment"][class*="active"]${notUI},
        [class*="segment"][class*="selected"]${notUI},
        [class*="segment"][class*="current"]${notUI},
        [class*="module"][class*="active"]${notUI},
        [class*="module"][class*="selected"]${notUI} {
          background-color: ${c.button} !important;
          color: ${readableTextColor(c.button)} !important;
          border: 1px solid ${c.button} !important;
        }
        [class*="segment"][class*="active"] *${notUI},
        [class*="segment"][class*="selected"] *${notUI},
        [class*="segment"][class*="current"] *${notUI},
        [class*="module"][class*="active"] *${notUI},
        [class*="module"][class*="selected"] *${notUI} {
          color: ${readableTextColor(c.button)} !important;
        }
        pre:not(.CodeMirror-line)${notUI}, code${notUI} {
          background-color: ${c.tableInner} !important;
          color: ${c.textSec} !important;
          border-color: ${c.accent} !important;
        }
        .card${notUI}, .panel${notUI}, .box${notUI}, .question-card${notUI}, .course-card${notUI}, .module-card${notUI}, .test-card${notUI} {
          border: ${borderRule} !important;
          border-radius: ${radiusRule} !important;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
        }
        /* Code Editors (CodeMirror, Ace, Monaco) */
        .CodeMirror,
        .ace_editor,
        .monaco-editor {
          background-color: ${c.bg} !important;
          color: ${c.textSec} !important;
          border: 1px solid ${c.tableHeader} !important;
          border-left: 3px solid ${c.button} !important;
          border-radius: ${radiusRule} !important;
          box-shadow: ${isDarkBg ? "inset 0 1px 4px rgba(0, 0, 0, 0.35)" : "inset 0 1px 3px rgba(0, 0, 0, 0.08)"} !important;
        }
        .CodeMirror-scroll,
        .ace_scroller, .ace_content,
        .monaco-editor-background, .monaco-editor .overflow-guard {
          background-color: ${c.bg} !important;
          color: ${c.textSec} !important;
        }
        .CodeMirror-gutters, .ace_gutter, .monaco-editor .margin {
          background-color: ${c.cardBg} !important;
          border-right: 1px solid ${c.accent} !important;
        }
        .CodeMirror-linenumber, .ace_gutter-cell, .monaco-editor .line-numbers {
          color: ${c.textSec} !important;
          opacity: 0.65;
        }
        .CodeMirror pre, .ace_line, .monaco-editor .view-line, .monaco-editor .view-line span {
          color: ${c.textSec} !important;
        }
        .CodeMirror-cursor, .ace_cursor, .monaco-editor .cursor {
          border-color: ${c.textMain} !important;
          background-color: ${c.textMain} !important;
        }
        .CodeMirror-selected,
        .CodeMirror-focused .CodeMirror-selected {
          background: ${c.tableHeader} !important;
        }
        table th, thead th, .card-header, .panel-heading {
          background-image: none !important;
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
          border-bottom: ${borderRule} !important;
        }
        table, table td, tbody tr, .list-group-item {
          background-image: none !important;
          background-color: ${c.tableInner} !important;
          color: ${c.textSec} !important;
          border-color: ${c.accent} !important;
        }
        input:not(.tp-input):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"])${notUI},
        textarea:not(.tp-input)${notUI},
        select:not(.tp-input)${notUI},
        .cstum-input-box${notUI},
        #txtError${notUI} {
          background-image: none !important;
          background-color: ${c.bg} !important;
          color: ${c.textSec} !important;
          border: 1px solid ${c.tableHeader} !important;
          border-left: 3px solid ${c.button} !important;
          border-radius: ${radiusRule} !important;
          box-shadow: ${isDarkBg ? "inset 0 1px 4px rgba(0, 0, 0, 0.35)" : "inset 0 1px 3px rgba(0, 0, 0, 0.08)"} !important;
        }
        input:not(.tp-input):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]):not([type="reset"]):focus${notUI},
        textarea:not(.tp-input):focus${notUI},
        select:not(.tp-input):focus${notUI} {
          border-color: ${c.button} !important;
          outline: none !important;
        }
        .bootstrap-select > .dropdown-toggle${notUI},
        .cstm-input-checkbox .checkmark${notUI},
        #btn-console-menu${notUI},
        .btn-console-menu${notUI} {
          background-image: none !important;
          background-color: ${c.tableInner} !important;
          color: ${c.textSec} !important;
          border: 1px solid ${c.accent} !important;
          border-radius: ${radiusRule} !important;
        }
        .bootstrap-select.form-control${notUI},
        div.bootstrap-select${notUI} {
          border: none !important;
          background: transparent !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
        .bootstrap-select > .dropdown-toggle${notUI},
        .bootstrap-select > .dropdown-toggle:focus${notUI},
        .bootstrap-select > .dropdown-toggle:hover${notUI} {
          background-image: none !important;
          background-color: ${c.tableInner} !important;
          color: ${c.textSec} !important;
          border: 1px solid ${c.accent} !important;
          border-radius: ${radiusRule} !important;
          box-shadow: none !important;
          outline: none !important;
        }
        .bootstrap-select .filter-option-inner-inner${notUI} {
          color: ${c.textSec} !important;
        }
        .bootstrap-select .dropdown-menu${notUI},
        .plus-nav-dropdown-menu${notUI},
        .square-dropdown-menu${notUI},
        .profile-dropdown-menu${notUI} {
          background-color: ${cardBgRule} !important;
          border: 1px solid ${c.accent} !important;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45) !important;
        }
        .bootstrap-select .dropdown-menu .inner${notUI},
        .bootstrap-select .dropdown-menu li a${notUI},
        .dropdown-item${notUI} {
          background-color: transparent !important;
          color: ${c.textSec} !important;
        }
        .bootstrap-select .dropdown-menu li a:hover${notUI},
        .bootstrap-select .dropdown-menu li.selected a${notUI},
        .bootstrap-select .dropdown-menu li.active a${notUI},
        .dropdown-item:hover${notUI},
        .dropdown-item.active${notUI} {
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
        }
        .div-question-container${notUI},
        #scolll${notUI} {
          background-color: ${cardBgRule} !important;
          border: none !important;
          box-shadow: none !important;
        }
        .div-question-container > nav${notUI},
        #question-container${notUI},
        .div-question-container .tab-content${notUI},
        .div-question-container .row${notUI},
        .test-cases${notUI},
        .test-cases .showTestCase${notUI},
        .test-case-container${notUI},
        .result-test-case-container${notUI},
        .total-test-case-result-container${notUI},
        #nav-tabContent${notUI},
        #nav-question${notUI},
        #nav-attempts${notUI},
        #nav-solution${notUI},
        #question-title${notUI},
        #div-question-title-underline-container${notUI},
        #question-description${notUI},
        .div-question-container .tab-pane${notUI} {
          background-color: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        #leftBarOptionsContainer#leftBarOptionsContainer .img-1-container${notUI},
        #leftBarOptionsContainer#leftBarOptionsContainer .img-1-container:hover${notUI},
        #leftBarOptionsContainer#leftBarOptionsContainer .img-1-container.active${notUI},
        #leftBarOptionsContainer#leftBarOptionsContainer #openSideFiles${notUI},
        #leftBarOptionsContainer#leftBarOptionsContainer #openSideFiles:hover${notUI},
        #leftBarOptionsContainer#leftBarOptionsContainer #openSideFiles.active${notUI} {
          background: ${cardBgRule} !important;
          background-color: ${cardBgRule} !important;
        }
        #openSideFiles::before,
        #openSideFiles::after,
        .img-1-container::before,
        .img-1-container::after {
          background: transparent !important;
          background-color: transparent !important;
        }
        .console-box-navbar${notUI} {
          background-image: none !important;
          background-color: ${c.tableHeader} !important;
          border-bottom: 1px solid ${c.accent} !important;
        }
        .console-box-navbar .close-option-container i${notUI} {
          color: ${c.textMain} !important;
        }
        .console-tabs${notUI} {
          color: ${c.textMain} !important;
          opacity: 0.72;
        }
        .console-tabs.selected${notUI} {
          color: ${c.textMain} !important;
          opacity: 1 !important;
          border-bottom: 2px solid ${c.button} !important;
        }
        .cstm-input-checkbox .checkmark${notUI} {
          border-radius: 4px !important;
        }
        .cstm-input-checkbox input:checked ~ .checkmark${notUI} {
          background-color: ${c.button} !important;
          border-color: ${c.button} !important;
        }
        .result-test-case${notUI} {
          background-color: ${c.bg} !important;
          border: 1px solid ${c.tableHeader} !important;
          border-left: 3px solid ${c.button} !important;
          border-radius: ${radiusRule} !important;
          padding: 10px 12px !important;
          box-shadow: ${isDarkBg ? "inset 0 1px 4px rgba(0, 0, 0, 0.35)" : "inset 0 1px 3px rgba(0, 0, 0, 0.08)"} !important;
        }
        .result-test-case pre${notUI} {
          background-color: transparent !important;
          border: none !important;
          margin: 0 !important;
          padding: 0 !important;
          color: ${c.textSec} !important;
        }
        #segmentContent *${notUI} {
          border-color: ${c.accent} !important;
        }
        #segmentContent .fa${notUI},
        #segmentContent i${notUI},
        #segmentContent svg${notUI} {
          color: ${c.textMain} !important;
        }
        #no-btn-modal${notUI},
        .no-btn${notUI} {
          background-color: ${c.tableHeader} !important;
          color: ${c.textMain} !important;
          border: 1px solid ${c.accent} !important;
          border-radius: ${radiusRule} !important;
          padding: 6px 16px !important;
        }
        button:not(.btn):not([type="submit"]):not(.execute_button):not(#yes-btn-modal):not(.yes-btn):not(#no-btn-modal):not(.no-btn):not(.feedback-ballon-submit):not(.btn-code-verify):not(.tp-btn):not(.tp-tab-btn):not(.tp-preset-btn):not(#tp-close-btn)${notUI} {
          background-color: transparent !important;
          border-color: transparent !important;
          color: ${c.textSec} !important;
        }
        .btn:not(.dropdown-toggle):not(.btn-link):not(.close):not(.navbar-toggler):not(.tp-btn)${notUI},
        button[type="submit"]${notUI},
        input[type="submit"]${notUI},
        .btn-primary${notUI},
        .execute_button${notUI},
        .resume-btn${notUI},
        [class*="resume"]${notUI},
        #yes-btn-modal${notUI},
        .yes-btn${notUI},
        .feedback-ballon-submit${notUI},
        .btn-code-verify${notUI} {
          background-image: none !important;
          background-color: ${c.button} !important;
          color: ${readableTextColor(c.button)} !important;
          border: 1px solid ${c.button} !important;
          border-radius: ${radiusRule} !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          text-align: center !important;
          padding: 6px 16px !important;
          width: auto !important;
          min-width: fit-content !important;
          line-height: 1.3 !important;
          overflow: visible !important;
        }
      `);
    } else if (e.borderRadius !== "8px" || e.blurStrength !== "0px") {
      cssParts.push(`
        .card, .panel, .box, .question-card, .course-card, .module-card, .test-card {
          border-radius: ${e.borderRadius} !important;
          ${e.blurStrength !== "0px" ? `backdrop-filter: blur(${e.blurStrength}) !important; -webkit-backdrop-filter: blur(${e.blurStrength}) !important;` : ""}
        }
      `);
    }

    injectStyleTag("tp-site-theme", cssParts.join("\n"));

    // Guard #openSideFiles against TestPad's dynamic inline background overrides
    const openSideBtn = document.getElementById("openSideFiles");
    if (openSideBtn && c && !openSideBtn.dataset.tpObserved) {
      openSideBtn.dataset.tpObserved = "1";
      let isEnforcing = false;
      const enforceSideBtnBg = () => {
        if (isEnforcing || !settings.colors) return;
        isEnforcing = true;
        const targetBg = settings.effects.blurStrength !== "0px"
          ? hexToRgba(settings.colors.cardBg, 0.72)
          : settings.colors.cardBg;
        openSideBtn.style.setProperty("background", targetBg, "important");
        queueMicrotask(() => { isEnforcing = false; });
      };
      enforceSideBtnBg();
      new MutationObserver(enforceSideBtnBg).observe(openSideBtn, {
        attributes: true,
        attributeFilter: ["style", "class"]
      });
    }

    fixUnthemedSurfaces();
    if (document.body && !document.body.dataset.tpSurfaceObserved) {
      document.body.dataset.tpSurfaceObserved = "1";
      let surfaceTimer = null;
      new MutationObserver((mutations) => {
        const hasRelevantMutation = mutations.some((m) => {
          if (m.target && (m.target.id === "tp-modal-overlay" || m.target.closest?.("#tp-modal-overlay, #tp-settings-btn"))) {
            return false;
          }
          return m.addedNodes.length > 0;
        });
        if (!hasRelevantMutation) return;
        clearTimeout(surfaceTimer);
        surfaceTimer = setTimeout(fixUnthemedSurfaces, 100);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  /**
   * Sweeps dynamically rendered TestPad question/answer containers whose
   * white backgrounds or dark text bypass static CSS selectors.
   */
  function fixUnthemedSurfaces() {
    const c = settings.colors;
    if (!c) {
      document.querySelectorAll('[data-tp-surface-fixed="1"]').forEach((el) => {
        el.style.removeProperty("background-color");
        delete el.dataset.tpSurfaceFixed;
      });
      document.querySelectorAll('[data-tp-color-fixed="1"]').forEach((el) => {
        el.style.removeProperty("color");
        delete el.dataset.tpColorFixed;
      });
      return;
    }

    const cardBgRule = settings.effects.blurStrength !== "0px"
      ? hexToRgba(c.cardBg, 0.72)
      : c.cardBg;
    const isDarkBg = readableTextColor(c.bg) === "#ffffff";
    const skipSelector = "#tp-settings-btn, #tp-modal-overlay, #tp-modal-overlay *, .CodeMirror, .CodeMirror *, .ace_editor, .ace_editor *, .monaco-editor, .monaco-editor *, pre, code, button, .btn, input, textarea, select";

    document.querySelectorAll('[data-tp-surface-fixed="1"]').forEach((el) => {
      el.style.setProperty("background-color", cardBgRule, "important");
    });

    const roots = document.querySelectorAll(".div-question-body-outter-container, #main-outter-body, .page-layout");
    roots.forEach((root) => {
      root.querySelectorAll("div, section, main, article, aside, form").forEach((el) => {
        if (el.matches(skipSelector)) return;
        const bg = parseRgbColor(getComputedStyle(el).backgroundColor);
        if (bg && bg.a > 0.5 && bg.r >= 235 && bg.g >= 235 && bg.b >= 235) {
          el.style.setProperty("background-color", cardBgRule, "important");
          el.dataset.tpSurfaceFixed = "1";
        }
      });
    });

    if (isDarkBg) {
      document.querySelectorAll(".div-question-body-outter-container").forEach((root) => {
        root.querySelectorAll("h1, h2, h3, h4, h5, h6, p, span, div, label, strong, b, small, a").forEach((el) => {
          if (el.matches(skipSelector)) return;
          const hasDirectText = Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0);
          if (!hasDirectText) return;
          const fg = parseRgbColor(getComputedStyle(el).color);
          if (fg && fg.a > 0.3 && relativeLuminance(fg.r, fg.g, fg.b) < 0.18) {
            const targetColor = /^H[1-6]$/.test(el.tagName) ? c.textMain : c.textSec;
            el.style.setProperty("color", targetColor, "important");
            el.dataset.tpColorFixed = "1";
          }
        });
      });
    } else {
      document.querySelectorAll('[data-tp-color-fixed="1"]').forEach((el) => {
        el.style.removeProperty("color");
        delete el.dataset.tpColorFixed;
      });
    }
  }

  function buildModalUI() {
    if (document.getElementById("tp-settings-btn")) return;

    const btn = document.createElement("div");
    btn.id = "tp-settings-btn";
    btn.title = "TestPad Customizer Settings";
    btn.innerHTML = `<i class="fa fa-cog"></i>`;
    document.body.appendChild(btn);

    const overlay = document.createElement("div");
    overlay.id = "tp-modal-overlay";
    overlay.innerHTML = `
      <div id="tp-modal">
        <div class="tp-modal-header">
          <h3><i class="fa fa-sliders-h"></i> TESTPAD CUSTOMIZER</h3>
          <button id="tp-close-btn" type="button">
            <i class="fa fa-times"></i>
          </button>
        </div>

        <div class="tp-modal-body">
          <div class="tp-tabs-bar">
            <button type="button" class="tp-tab-btn active" data-tab="tab-general"><i class="fa fa-user-cog"></i> General</button>
            <button type="button" class="tp-tab-btn" data-tab="tab-layout"><i class="fa fa-columns"></i> Layout</button>
            <button type="button" class="tp-tab-btn" data-tab="tab-themes"><i class="fa fa-palette"></i> Themes</button>
          </div>

          <div class="tp-content">
            <!-- TAB 1: GENERAL -->
            <div id="tab-general" class="tp-tab-content active">
              <div class="tp-form-group">
                <label><i class="fa fa-font"></i> Font Style</label>
                <select id="tp-inp-font" class="tp-input">
                  ${FONTS.map((f) => `<option value="${escapeHtml(f)}" ${settings.selectedFont === f ? "selected" : ""}>${escapeHtml(f)}</option>`).join("")}
                </select>
              </div>

              <div class="tp-form-grid">
                <div class="tp-form-group">
                  <label><i class="fa fa-square"></i> Border Radius</label>
                  <select id="tp-inp-radius" class="tp-input">
                    ${["0px", "4px", "8px", "12px", "16px"].map((r) => `<option value="${r}" ${settings.effects.borderRadius === r ? "selected" : ""}>${r}</option>`).join("")}
                  </select>
                </div>

                <div class="tp-form-group">
                  <label><i class="fa fa-border-style"></i> Border Width</label>
                  <select id="tp-inp-border-width" class="tp-input">
                    ${["0px", "1px", "2px", "3px"].map((w) => `<option value="${w}" ${settings.effects.borderWidth === w ? "selected" : ""}>${w}</option>`).join("")}
                  </select>
                </div>

                <div class="tp-form-group">
                  <label><i class="fa fa-magic"></i> Glass Blur Strength</label>
                  <select id="tp-inp-blur" class="tp-input">
                    ${["0px", "4px", "8px", "12px"].map((b) => `<option value="${b}" ${settings.effects.blurStrength === b ? "selected" : ""}>${b === "0px" ? "Off (0px)" : b}</option>`).join("")}
                  </select>
                </div>
              </div>
            </div>

            <!-- TAB 2: LAYOUT -->
            <div id="tab-layout" class="tp-tab-content">
              <div class="tp-form-grid">
                <div class="tp-form-group">
                  <label><i class="fa fa-arrows-alt-h"></i> Content Max Width</label>
                  <select id="tp-inp-maxwidth" class="tp-input">
                    <option value="default" ${settings.layout.maxWidth === "default" ? "selected" : ""}>Site Default</option>
                    <option value="1120px" ${settings.layout.maxWidth === "1120px" ? "selected" : ""}>Focused (1120px)</option>
                    <option value="1280px" ${settings.layout.maxWidth === "1280px" ? "selected" : ""}>Standard (1280px)</option>
                    <option value="1440px" ${settings.layout.maxWidth === "1440px" ? "selected" : ""}>Wide (1440px)</option>
                    <option value="100%" ${settings.layout.maxWidth === "100%" ? "selected" : ""}>Full Width (100%)</option>
                  </select>
                </div>

                <div class="tp-form-group">
                  <label><i class="fa fa-bars"></i> Sidebar Mode</label>
                  <select id="tp-inp-sidebar" class="tp-input">
                    <option value="default" ${settings.layout.sidebarMode === "default" ? "selected" : ""}>Default</option>
                    <option value="compact" ${settings.layout.sidebarMode === "compact" ? "selected" : ""}>Compact (200px)</option>
                    <option value="hidden" ${settings.layout.sidebarMode === "hidden" ? "selected" : ""}>Hidden (Full Content)</option>
                  </select>
                </div>

                <div class="tp-form-group">
                  <label><i class="fa fa-window-maximize"></i> Top Header / Navbar</label>
                  <select id="tp-inp-header" class="tp-input">
                    <option value="default" ${settings.layout.headerMode === "default" ? "selected" : ""}>Default</option>
                    <option value="sticky" ${settings.layout.headerMode === "sticky" ? "selected" : ""}>Sticky on Scroll</option>
                    <option value="compact" ${settings.layout.headerMode === "compact" ? "selected" : ""}>Compact Height</option>
                    <option value="hidden" ${settings.layout.headerMode === "hidden" ? "selected" : ""}>Hidden</option>
                  </select>
                </div>

                <div class="tp-form-group">
                  <label><i class="fa fa-code"></i> Problem / Editor Split</label>
                  <select id="tp-inp-split" class="tp-input">
                    <option value="default" ${settings.layout.splitView === "default" ? "selected" : ""}>Site Default</option>
                    <option value="horizontal" ${settings.layout.splitView === "horizontal" ? "selected" : ""}>Side-by-Side</option>
                    <option value="vertical" ${settings.layout.splitView === "vertical" ? "selected" : ""}>Stacked Vertical</option>
                  </select>
                </div>

                <div class="tp-form-group">
                  <label><i class="fa fa-expand"></i> Card Padding</label>
                  <select id="tp-inp-padding" class="tp-input">
                    <option value="default" ${settings.layout.cardPadding === "default" ? "selected" : ""}>Site Default</option>
                    <option value="10px" ${settings.layout.cardPadding === "10px" ? "selected" : ""}>Compact (10px)</option>
                    <option value="16px" ${settings.layout.cardPadding === "16px" ? "selected" : ""}>Comfortable (16px)</option>
                    <option value="24px" ${settings.layout.cardPadding === "24px" ? "selected" : ""}>Spacious (24px)</option>
                  </select>
                </div>
              </div>

              <div class="tp-form-grid" style="margin-top: 6px;">
                <label class="tp-check-row">
                  <input id="tp-chk-footer" type="checkbox" ${settings.layout.hideFooter ? "checked" : ""} />
                  <span>Hide Footer</span>
                </label>
                <label class="tp-check-row">
                  <input id="tp-chk-breadcrumbs" type="checkbox" ${settings.layout.hideBreadcrumbs ? "checked" : ""} />
                  <span>Hide Breadcrumbs</span>
                </label>
                <label class="tp-check-row">
                  <input id="tp-chk-banners" type="checkbox" ${settings.layout.hideBanners ? "checked" : ""} />
                  <span>Hide Banners</span>
                </label>
              </div>
            </div>

            <!-- TAB 3: THEMES -->
            <div id="tab-themes" class="tp-tab-content">
              <div id="tp-themes-grid" class="tp-themes-grid"></div>
            </div>
          </div>
        </div>

        <div class="tp-modal-footer">
          <button id="tp-reset-btn" type="button" class="tp-btn tp-btn-reset"><i class="fa fa-undo"></i> Reset Defaults</button>
          <button id="tp-save-btn" type="button" class="tp-btn tp-btn-save"><i class="fa fa-save"></i> Save &amp; Apply</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    let draftThemeName = settings.selectedTheme || "Site Default";
    let draftColors = settings.colors ? { ...settings.colors } : null;

    const themesGrid = overlay.querySelector("#tp-themes-grid");
    Object.entries(THEMES).forEach(([name, theme]) => {
      const card = document.createElement("div");
      card.className = "theme-btn" + (draftThemeName === name ? " selected" : "");
      card.innerHTML = theme
        ? `
          <div class="theme-preview">
            <div class="tp-c" style="background:${theme.bg}"></div>
            <div class="tp-c" style="background:${theme.accent}"></div>
            <div class="tp-c" style="background:${theme.textMain}"></div>
            <div class="tp-c" style="background:${theme.cheater}"></div>
          </div>
          ${escapeHtml(name)}
        `
        : `
          <div class="theme-preview">
            <div class="tp-c" style="background:linear-gradient(135deg,#ffffff,#94a3b8)"></div>
          </div>
          ${escapeHtml(name)}
        `;

      card.addEventListener("click", () => {
        draftThemeName = name;
        draftColors = theme
          ? {
            bg: theme.bg,
            textMain: theme.textMain,
            textSec: theme.textSec,
            accent: theme.accent,
            tableHeader: theme.tableHeader,
            tableInner: theme.tableInner,
            cardBg: theme.cardBg || theme.tableInner,
            button: theme.button
          }
          : null;
        themesGrid.querySelectorAll(".theme-btn").forEach((el) => el.classList.remove("selected"));
        card.classList.add("selected");
      });
      themesGrid.appendChild(card);
    });

    btn.addEventListener("click", () => {
      overlay.style.display = "flex";
    });
    overlay.querySelector("#tp-close-btn").addEventListener("click", () => {
      overlay.style.display = "none";
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.style.display = "none";
    });

    overlay.querySelectorAll(".tp-tab-btn").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        overlay.querySelectorAll(".tp-tab-btn").forEach((b) => b.classList.remove("active"));
        overlay.querySelectorAll(".tp-tab-content").forEach((c) => c.classList.remove("active"));
        tabBtn.classList.add("active");
        const target = document.getElementById(tabBtn.dataset.tab);
        if (target) target.classList.add("active");
      });
    });

    overlay.querySelector("#tp-reset-btn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    });

    overlay.querySelector("#tp-save-btn").addEventListener("click", () => {
      const updated = {
        selectedFont: document.getElementById("tp-inp-font").value,
        selectedTheme: draftThemeName,
        colors: draftColors,
        layout: {
          maxWidth: document.getElementById("tp-inp-maxwidth").value,
          sidebarMode: document.getElementById("tp-inp-sidebar").value,
          headerMode: document.getElementById("tp-inp-header").value,
          splitView: document.getElementById("tp-inp-split").value,
          cardPadding: document.getElementById("tp-inp-padding").value,
          hideFooter: document.getElementById("tp-chk-footer").checked,
          hideBreadcrumbs: document.getElementById("tp-chk-breadcrumbs").checked,
          hideBanners: document.getElementById("tp-chk-banners").checked
        },
        effects: {
          borderRadius: document.getElementById("tp-inp-radius").value,
          borderWidth: document.getElementById("tp-inp-border-width").value,
          blurStrength: document.getElementById("tp-inp-blur").value
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.location.reload();
    });
  }

  if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg) => {
      if (msg && msg.type === "TOGGLE_TESTPAD_PANEL_MODAL") {
        const overlay = document.getElementById("tp-modal-overlay");
        if (overlay) {
          overlay.style.display = overlay.style.display === "flex" ? "none" : "flex";
        }
      }
    });
  }

  function init() {
    loadFontAwesome();
    loadGoogleFont(settings.selectedFont);
    injectModalStyles();
    buildModalUI();
    applySiteThemeAndLayout();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
