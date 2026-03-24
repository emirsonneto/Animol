import React, { createContext, useContext, useState } from "react";

export const DownloadContext = createContext();

export const DownloadProvider = ({ children }) => {
  const [downloads, setDownloads] = useState([]);

  const addDownload = (anime) => {
    setDownloads((prev) => {
      const existe = prev.some(d => d.mal_id === anime.mal_id);
      if (existe) return prev;
      return [...prev, { ...anime, progress: 0 }];
    });
  };

  const removeDownload = (mal_id) => {
    setDownloads(prev => prev.filter(d => d.mal_id !== mal_id));
  };

  return (
    <DownloadContext.Provider value={{ downloads, addDownload, removeDownload }}>
      {children}
    </DownloadContext.Provider>
  );
};

// Hook
export const useDownload = () => useContext(DownloadContext);