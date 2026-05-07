/**
 * Theme CSS Generator
 * 
 * Generates global.css from theme.ts exports.
 * Run: npm run generate:theme
 * 
 * Uses regex extraction to avoid ESM/CommonJS conflicts with React Native.
 */

const fs = require('fs');
const path = require('path');

const themePath = path.resolve('./src/constants/theme.ts');
const themeContent = fs.readFileSync(themePath, 'utf8');

// ============================================
// PARSE SCALES FROM THEME.TS
// ============================================

function extractScale(content, scaleName) {
  // Find the start of the object
  const startPattern = new RegExp(`export const ${scaleName}\\s*=\\s*\\{`);
  const startMatch = content.match(startPattern);
  if (!startMatch) return null;
  
  const startIdx = startMatch.index + startMatch[0].length;
  
  // Find the matching closing brace (count nesting)
  let depth = 1;
  let endIdx = startIdx;
  for (let i = startIdx; i < content.length && depth > 0; i++) {
    if (content[i] === '{') depth++;
    else if (content[i] === '}') depth--;
    if (depth === 0) {
      endIdx = i;
      break;
    }
  }
  
  const objectContent = content.substring(startIdx, endIdx);
  
  const scale = {};
  // Match patterns like: 50:  '#ECFDF5', or 500: '#10B981',
  const entries = objectContent.match(/(\d+):\s*['"]([^'"]+)['"]/g);
  
  if (entries) {
    entries.forEach(entry => {
      const colonIdx = entry.indexOf(':');
      const key = entry.substring(0, colonIdx).trim();
      const value = entry.substring(colonIdx + 1).trim().replace(/['"]/g, '');
      scale[key] = value;
    });
  }
  
  return scale;
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `${r} ${g} ${b}`;
}

function generateOrdinalScales(scale, prefix) {
  if (!scale) return '';
  
  return Object.entries(scale)
    .filter(([key]) => /^\d+$/.test(key)) // Only numeric keys
    .map(([key, hex]) => `  --color-${prefix}-${key}: ${hexToRgb(hex)};`)
    .join('\n');
}

function extractNestedObject(content, objName, propName) {
  // Match: neutralsLight = { background: { base: '#FFFFFF', ... } }
  const pattern = new RegExp(`export const ${objName}\s*=\s*\\{([^}]+\\{[^}]+\\}[^}]*)\\}`, 's');
  const match = content.match(pattern);
  
  if (!match) return null;
  
  const fullMatch = match[0];
  const propPattern = new RegExp(`${propName}:\\s*['"]([^'"]+)['"]`);
  const propMatch = fullMatch.match(propPattern);
  
  return propMatch ? propMatch[1] : null;
}

function extractBackgroundColors(content, theme) {
  const neutrals = theme === 'light' ? 'neutralsLight' : 'neutralsDark';
  const prefix = theme === 'light' ? 'neutralsLight.' : 'neutralsDark.';
  
  const basePattern = new RegExp(`${prefix.replace('.', '\\.')}${propName}`);
  
  const results = {};
  
  // Extract background properties
  const bgMatch = content.match(new RegExp(`${neutrals}[\\s\\S]*?background:[\\s\\S]*?\\{([^}]+)\\}`, 's'));
  if (bgMatch) {
    const entries = bgMatch[1].match(/(\w+):\s*['"]([^'"]+)['"]/g);
    if (entries) {
      entries.forEach(entry => {
        const [key, value] = entry.split(':').map(s => s.trim().replace(/['"]/g, ''));
        results[key] = value;
      });
    }
  }
  
  return results;
}

// ============================================
// EXTRACT ALL SCALES
// ============================================
const first = extractScale(themeContent, 'first');
const second = extractScale(themeContent, 'second');
const third = extractScale(themeContent, 'third');
const fourth = extractScale(themeContent, 'fourth');
const fifth = extractScale(themeContent, 'fifth');
const error = extractScale(themeContent, 'error');

// Success/Warning are aliases to first/second (Obsidian theme)
// success = first (Electric Emerald), warning = second (Automotive Amber)
const success = first;
const warning = second;

// Dark variants - use same scales (vibrant on dark)
const firstDark = first; // Vibrant in dark mode
const secondDark = second; // Vibrant in dark mode
const thirdDark = third;
const fourthDark = fourth;
const fifthDark = fifth;
const successDark = firstDark; // Same as first
const warningDark = secondDark; // Same as second
const errorDark = error;

// Extract neutrals (light)
const neutralsLight = {};
const nlMatch = themeContent.match(/export const neutralsLight\s*=\s*\{([\s\S]*?)(?=\n\nexport|const\s+\w+\s*=|const\s+\w+\s*=\s*\{)/);
if (nlMatch) {
  const nlContent = nlMatch[1];
  ['base', 'subtle', 'surface', 'elevated'].forEach(prop => {
    const m = nlContent.match(new RegExp(`${prop}:\\s*['"]([^'"]+)['"]`));
    if (m) neutralsLight[prop] = m[1];
  });
  const textMatch = nlContent.match(/text:[\s\S]*?\{([\s\S]*?)\}/);
  if (textMatch) {
    ['primary', 'secondary', 'muted', 'inverse'].forEach(prop => {
      const m = textMatch[1].match(new RegExp(`${prop}:\\s*['"]([^'"]+)['"]`));
      if (m) neutralsLight[`text_${prop}`] = m[1];
    });
  }
  const borderMatch = nlContent.match(/border:[\s\S]*?\{([\s\S]*?)\}/);
  if (borderMatch) {
    ['subtle', 'default', 'strong'].forEach(prop => {
      const m = borderMatch[1].match(new RegExp(`${prop}:\\s*['"]([^'"]+)['"]`));
      if (m) neutralsLight[`border_${prop}`] = m[1];
    });
  }
}

// Extract neutrals (dark)
const neutralsDark = {};
const ndMatch = themeContent.match(/export const neutralsDark\s*=\s*\{([\s\S]*?)(?=\n\n\/\/|const\s+caravan)/);
if (ndMatch) {
  const ndContent = ndMatch[1];
  ['base', 'subtle', 'surface', 'elevated', 'popover'].forEach(prop => {
    const m = ndContent.match(new RegExp(`${prop}:\\s*['"]([^'"]+)['"]`));
    if (m) neutralsDark[prop] = m[1];
  });
  const textMatch = ndContent.match(/text:[\s\S]*?\{([\s\S]*?)\}/);
  if (textMatch) {
    ['primary', 'secondary', 'muted', 'inverse'].forEach(prop => {
      const m = textMatch[1].match(new RegExp(`${prop}:\\s*['"]([^'"]+)['"]`));
      if (m) neutralsDark[`text_${prop}`] = m[1];
    });
  }
  const borderMatch = ndContent.match(/border:[\s\S]*?\{([\s\S]*?)\}/);
  if (borderMatch) {
    ['subtle', 'default', 'strong'].forEach(prop => {
      const m = borderMatch[1].match(new RegExp(`${prop}:\\s*['"]([^'"]+)['"]`));
      if (m) neutralsDark[`border_${prop}`] = m[1];
    });
  }
}

// ============================================
// EXTRACT SHADOWS FROM THEME.TS
// ============================================
function extractShadows(content) {
  const shadows = { light: {}, dark: {} };
  
  // Match export const shadows = { light: { ... }, dark: { ... } }
  const shadowsMatch = content.match(/export const shadows\s*=\s*\{[\s\S]*?light:\s*\{([^}]+)\}[\s\S]*?dark:\s*\{([^}]+)\}/);
  if (shadowsMatch) {
    // Extract light shadows - handle both quoted and unquoted keys
    const lightContent = shadowsMatch[1];
    const lightEntries = lightContent.match(/['"]?(\w+)['"]?\s*:\s*['"]([^'"]+)['"]/g);
    if (lightEntries) {
      lightEntries.forEach(entry => {
        const colonIdx = entry.indexOf(':');
        const key = entry.substring(0, colonIdx).trim().replace(/['"]/g, '');
        const value = entry.substring(colonIdx + 1).trim().replace(/['"]/g, '');
        shadows.light[key] = value;
      });
    }
    
    // Extract dark shadows - handle both quoted and unquoted keys
    const darkContent = shadowsMatch[2];
    const darkEntries = darkContent.match(/['"]?(\w+)['"]?\s*:\s*['"]([^'"]+)['"]/g);
    if (darkEntries) {
      darkEntries.forEach(entry => {
        const colonIdx = entry.indexOf(':');
        const key = entry.substring(0, colonIdx).trim().replace(/['"]/g, '');
        const value = entry.substring(colonIdx + 1).trim().replace(/['"]/g, '');
        shadows.dark[key] = value;
      });
    }
  }
  
  return shadows;
}

function extractInputFocusGlow(content) {
  const glow = { light: {}, dark: {} };
  
  // Match export const inputFocusGlow
  const glowMatch = content.match(/export const inputFocusGlow\s*=\s*\{[\s\S]*?light:\s*\{([^}]+)\}[\s\S]*?dark:\s*\{([^}]+)\}/);
  if (glowMatch) {
    // Extract light
    const borderMatch = glowMatch[1].match(/border:\s*['"]([^'"]+)['"]/);
    const shadowMatch = glowMatch[1].match(/shadow:\s*['"]([^'"]+)['"]/);
    if (borderMatch) glow.light.border = borderMatch[1];
    if (shadowMatch) glow.light.shadow = shadowMatch[1];
    
    // Extract dark
    const darkBorderMatch = glowMatch[2].match(/border:\s*['"]([^'"]+)['"]/);
    const darkShadowMatch = glowMatch[2].match(/shadow:\s*['"]([^'"]+)['"]/);
    if (darkBorderMatch) glow.dark.border = darkBorderMatch[1];
    if (darkShadowMatch) glow.dark.shadow = darkShadowMatch[1];
  }
  
  return glow;
}

const shadows = extractShadows(themeContent);
const inputFocusGlow = extractInputFocusGlow(themeContent);

// ============================================
// GENERATE CSS
// ============================================

const lightVars = `
:root {
  /* ============================================
     OPENCODE OUTDOOR PREMIUM - LIGHT THEME
     Generated from src/constants/theme.ts
     ============================================ */

  /* 1st - Emerald (Primary) */
${generateOrdinalScales(first, '1st')}

  /* 2nd - Amber (Secondary) */
${generateOrdinalScales(second, '2nd')}

  /* 3rd - Violet (Tertiary) */
${generateOrdinalScales(third, '3rd')}

  /* 4th - Brown (Earth) */
${generateOrdinalScales(fourth, '4th')}

  /* 5th - Stone (Neutral) */
${generateOrdinalScales(fifth, '5th')}

  /* Semantic Colors */
${generateOrdinalScales(success, 'success')}
${generateOrdinalScales(warning, 'warning')}
${generateOrdinalScales(error, 'error')}

  /* Background System */
${neutralsLight.base ? `  --color-background-base: ${hexToRgb(neutralsLight.base)};` : ''}
${neutralsLight.subtle ? `  --color-background-subtle: ${hexToRgb(neutralsLight.subtle)};` : ''}
${neutralsLight.surface ? `  --color-background-surface: ${hexToRgb(neutralsLight.surface)};` : ''}
${neutralsLight.elevated ? `  --color-background-elevated: ${hexToRgb(neutralsLight.elevated)};` : ''}

  /* Typography */
${neutralsLight.text_primary ? `  --color-typography-0: ${hexToRgb(neutralsLight.text_primary)};` : ''}
${neutralsLight.text_secondary ? `  --color-typography-50: ${hexToRgb(neutralsLight.text_secondary)};` : ''}
${neutralsLight.text_muted ? `  --color-typography-100: ${hexToRgb(neutralsLight.text_muted)};` : ''}
${neutralsLight.text_inverse ? `  --color-typography-900: ${hexToRgb(neutralsLight.text_inverse)};` : ''}

  /* Borders */
${neutralsLight.border_subtle ? `  --color-border-subtle: ${hexToRgb(neutralsLight.border_subtle)};` : ''}
${neutralsLight.border_default ? `  --color-border-default: ${hexToRgb(neutralsLight.border_default)};` : ''}
${neutralsLight.border_strong ? `  --color-border-strong: ${hexToRgb(neutralsLight.border_strong)};` : ''}
}`;

const darkVars = `
.dark {
  /* ============================================
     OPENCODE OUTDOOR PREMIUM - DARK THEME
     Generated from src/constants/theme.ts
     ============================================ */

  /* 1st - Emerald (Vibrant for dark) */
${generateOrdinalScales(firstDark, '1st')}

  /* 2nd - Amber (Vibrant) */
${generateOrdinalScales(secondDark, '2nd')}

  /* 3rd - Violet */
${generateOrdinalScales(thirdDark, '3rd')}

  /* 4th - Brown */
${generateOrdinalScales(fourthDark, '4th')}

  /* 5th - Stone */
${generateOrdinalScales(fifthDark, '5th')}

  /* Semantic Colors */
${generateOrdinalScales(successDark, 'success')}
${generateOrdinalScales(warningDark, 'warning')}
${generateOrdinalScales(errorDark, 'error')}

  /* Background System - Gemini Neutrals */
${neutralsDark.base ? `  --color-background-base: ${hexToRgb(neutralsDark.base)};` : ''}
${neutralsDark.subtle ? `  --color-background-subtle: ${hexToRgb(neutralsDark.subtle)};` : ''}
${neutralsDark.surface ? `  --color-background-surface: ${hexToRgb(neutralsDark.surface)};` : ''}
${neutralsDark.elevated ? `  --color-background-elevated: ${hexToRgb(neutralsDark.elevated)};` : ''}
${neutralsDark.popover ? `  --color-background-popover: ${hexToRgb(neutralsDark.popover)};` : ''}

  /* Typography - Off-white, no pure white */
${neutralsDark.text_primary ? `  --color-typography-0: ${hexToRgb(neutralsDark.text_primary)};` : ''}
${neutralsDark.text_secondary ? `  --color-typography-50: ${hexToRgb(neutralsDark.text_secondary)};` : ''}
${neutralsDark.text_muted ? `  --color-typography-100: ${hexToRgb(neutralsDark.text_muted)};` : ''}
${neutralsDark.text_inverse ? `  --color-typography-900: ${hexToRgb(neutralsDark.text_inverse)};` : ''}

  /* Borders */
${neutralsDark.border_subtle ? `  --color-border-subtle: ${hexToRgb(neutralsDark.border_subtle)};` : ''}
${neutralsDark.border_default ? `  --color-border-default: ${hexToRgb(neutralsDark.border_default)};` : ''}
${neutralsDark.border_strong ? `  --color-border-strong: ${hexToRgb(neutralsDark.border_strong)};` : ''}
${getShadowCSS(shadows.dark, inputFocusGlow.dark)}
}`;

// Generate shadow CSS from extracted values inline
function getShadowCSS(shadowObj, glowObj) {
  let css = '\n  /* Shadows */\n';
  ['sm', 'md', 'lg', 'xl', '2xl'].forEach(key => {
    if (shadowObj[key]) css += `  --shadow-${key}: ${shadowObj[key]};\n`;
  });
  if (glowObj.shadow) css += `  --shadow-focus-green: ${glowObj.shadow};\n`;
  return css;
}

const utilities = `
/* ============================================
   COMPONENT UTILITIES
   ============================================ */

@layer utilities {
  /* Background Utilities */
  .bg-base {
    background-color: rgb(var(--color-background-base) / 1);
  }
  .bg-surface {
    background-color: rgb(var(--color-background-surface) / 1);
  }
  .bg-elevated {
    background-color: rgb(var(--color-background-elevated) / 1);
  }

  /* Border Utilities */
  .border-subtle {
    border-color: rgb(var(--color-border-subtle) / 1);
  }
  .border-default {
    border-color: rgb(var(--color-border-default) / 1);
  }
  .border-strong {
    border-color: rgb(var(--color-border-strong) / 1);
  }
}`;

// ============================================
// FONT VARIABLES (Typography System)
// ============================================
const fontVars = `
/* ============================================
   TYPOGRAPHY VARIABLES (Modern Outdoor Premium)
   ============================================ */
:root {
  /* Primary: Inter (Web/Android), SF Pro Display (iOS) */
  --font-inter: 'Inter';
  --font-sf-pro: 'SF Pro Display';
  --font-roboto: 'Roboto';
  
  /* Monospace: JetBrains Mono, Berkeley Mono */
  --font-jetbrains: 'JetBrains Mono';
  --font-berkeley: 'Berkeley Mono';
  
  /* Typography weights */
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
`;

// ============================================
// OUTPUT
// ============================================
const output = `@tailwind base;
@tailwind components;
@tailwind utilities;

${fontVars}

${lightVars.slice(0, -1)}${getShadowCSS(shadows.light, inputFocusGlow.light)}
}

${darkVars}
${utilities}
`;

const outputPath = path.resolve(__dirname, '../global.css');
fs.writeFileSync(outputPath, output);

console.log('✅ global.css generated from theme.ts');
console.log(`📁 Output: ${outputPath}`);
