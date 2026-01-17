// constants/Colors.ts

export const Colors = {
  light: {
    // --- Brand & Identity ---
    primary: '#232f3e',             // Amazon Dark Navy (Squid Ink)
    secondary: '#37475a',           // Lighter Navy (Sub-menus/Headers)
    accent: '#febd69',              // The "Smile" Yellow/Orange
    primeBlue: '#00a8e1',           // Amazon Prime Blue
    
    // --- Navigation & Headers ---
    // The iconic Amazon header gradient (Light Teal to Sky Blue)
    headerTop: '#84d8e3',           
    headerBottom: '#a6e6e2',        
    headerSearchIcon: '#111111',    // Darker icon for search contrast
    tabBarActive: '#007185',        // Teal blue for active tabs
    tabBarInactive: '#111111',      // Pure black for inactive tabs

    // --- Backgrounds ---
    background: '#eaeded',          // App body background (Light Grey)
    cardBackground: '#ffffff',      // Pure white for product cards
    inputBackground: '#ffffff',     // Text input backgrounds

    // --- Buttons ---
    // Two distinct shades for the checkout experience
    buttonBuyNow: '#ffa41c',        // Deep Orange (Golden)
    buttonAddToCart: '#ffd814',     // Bright Yellow
    buttonGeneric: '#eff0f3',       // Light grey for standard buttons
    buttonBorder: '#d5d9d9',        // Border for generic buttons
    
    // --- Typography ---
    text: '#0f1111',                // Main body text
    textMuted: '#565959',           // Grey text for "Description" or "Review count"
    link: '#007185',                // Standard Amazon Link Blue
    price: '#B12704',               // Dark Red for Price display
    white: '#ffffff',
    black: '#000000',
    
    // --- Ratings & Status ---
    rating: '#ffa41c',              // Golden Yellow for Stars
    success: '#007600',             // Green for "In Stock"
    error: '#ba000d',               // Red for "Out of Stock" or Errors
    
    // --- Borders & Shadows ---
    borderLight: '#dddddd',         // Subtle lines between items
    borderMedium: '#bbbfbf',        // Stronger borders for cards
    shadowColor: '#000000',
  },

  // Dark mode mappings (for future-proofing)
  dark: {
    primary: '#131921',
    secondary: '#232f3e',
    background: '#000000',
    text: '#ffffff',
    textMuted: '#a7abb1',
    cardBackground: '#131921',
    borderLight: '#3a4553',
    buttonBuyNow: '#ffa41c',
    buttonAddToCart: '#ffd814',
    rating: '#ffa41c',
    link: '#99d1db',
    white: '#ffffff',
    black: '#000000',
  }
};

export type ColorTheme = typeof Colors.light;