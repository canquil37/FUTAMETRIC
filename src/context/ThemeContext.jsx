import React, { createContext, useState, useEffect } from 'react';

const themes = {
  darkPro: {
    name: 'Dark Pro',
    primary: '#D4AF37',
    secondary: '#9CA3AF',
    background: '#0f172a', // Slate 900
    surface: '#1e293b',    // Slate 800
    text: '#f8fafc',       // Slate 50
    textSecondary: '#94a3b8', // Slate 400
    accent: '#D4AF37',     // Gold
    accentGradientFrom: '#d97706', // Amber 600
    accentGradientTo: '#fbbf24',   // Amber 400
    accentBlue: '#38bdf8', // Sky 400
    border: 'rgba(255, 255, 255, 0.1)',
    hover: 'rgba(255, 255, 255, 0.05)',
    glassBg: 'rgba(15, 23, 42, 0.7)',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
    glassBlur: '12px',
    shadowGlow: '0 0 20px rgba(212, 175, 55, 0.15)',
  },
  darkNormal: {
    name: 'Dark Normal',
    primary: '#D4AF37',
    secondary: '#6B7280',
    background: '#000000',
    surface: '#171717',    // Neutral 900
    text: '#FFFFFF',
    textSecondary: '#a3a3a3',
    accent: '#D4AF37',
    accentGradientFrom: '#ca8a04',
    accentGradientTo: '#facc15',
    accentBlue: '#60A5FA',
    border: 'rgba(255, 255, 255, 0.15)',
    hover: 'rgba(255, 255, 255, 0.1)',
    glassBg: 'rgba(0, 0, 0, 0.7)',
    glassBorder: 'rgba(255, 255, 255, 0.15)',
    glassBlur: '12px',
    shadowGlow: '0 0 20px rgba(212, 175, 55, 0.15)',
  },
  blue: {
    name: 'Blue',
    primary: '#3B82F6',
    secondary: '#60A5FA',
    background: '#eff6ff', // Blue 50
    surface: '#ffffff',
    text: '#1e293b',       // Slate 800
    textSecondary: '#64748b', // Slate 500
    accent: '#3b82f6',     // Blue 500
    accentGradientFrom: '#2563eb', // Blue 600
    accentGradientTo: '#60a5fa',   // Blue 400
    accentBlue: '#3B82F6',
    border: 'rgba(59, 130, 246, 0.1)',
    hover: 'rgba(59, 130, 246, 0.05)',
    glassBg: 'rgba(255, 255, 255, 0.7)',
    glassBorder: 'rgba(59, 130, 246, 0.1)',
    glassBlur: '12px',
    shadowGlow: '0 0 20px rgba(59, 130, 246, 0.15)',
  },
  white: {
    name: 'White',
    primary: '#000000',
    secondary: '#4B5563',
    background: '#ffffff',
    surface: '#f9fafb',    // Gray 50
    text: '#000000',
    textSecondary: '#6b7280', // Gray 500
    accent: '#000000',
    accentGradientFrom: '#1f2937', // Gray 800
    accentGradientTo: '#4b5563',   // Gray 600
    accentBlue: '#3B82F6',
    border: 'rgba(0, 0, 0, 0.05)',
    hover: 'rgba(0, 0, 0, 0.03)',
    glassBg: 'rgba(255, 255, 255, 0.8)',
    glassBorder: 'rgba(0, 0, 0, 0.05)',
    glassBlur: '12px',
    shadowGlow: '0 0 15px rgba(0, 0, 0, 0.05)',
  }
};

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('darkPro');

  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('appTheme', themeName);
    }
  };

  const theme = themes[currentTheme];

  // Apply CSS variables to root for easier Tailwind usage if needed
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--glass-bg', theme.glassBg);
    root.style.setProperty('--glass-border', theme.glassBorder);
    root.style.setProperty('--glass-blur', theme.glassBlur);
    root.style.setProperty('--accent-color', theme.accent);
    root.style.setProperty('--shadow-glow', theme.shadowGlow);
    root.style.setProperty('--bg-color', theme.background);
    root.style.setProperty('--text-color', theme.text);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      currentTheme,
      changeTheme,
      themes 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};