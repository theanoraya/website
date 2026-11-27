import React, { createContext, useContext, useState, useEffect } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

const MouseContext = createContext<MousePosition>({ x: 0, y: 0 });

export const MouseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <MouseContext.Provider value={position}>
      {children}
    </MouseContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useMousePosition = () => useContext(MouseContext);
