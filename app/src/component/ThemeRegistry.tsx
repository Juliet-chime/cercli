// src/components/ThemeRegistry.tsx
'use client';
import { useServerInsertedHTML } from 'next/navigation';
import React from 'react';
import { CacheProvider } from '@emotion/react';
import createEmotionCache from '@emotion/cache';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const cache = createEmotionCache({ key: 'mui' });
  cache.compat = true;

  useServerInsertedHTML(() => {
    return (
      <style
        data-emotion={`${cache.key} ${Object.keys(cache.inserted).join(' ')}`}
        dangerouslySetInnerHTML={{
          __html: Object.values(cache.inserted).join(' '),
        }}
      />
    );
  });

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}