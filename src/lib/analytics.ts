// Vercel Analytics Integration
// This file provides a wrapper for Vercel Analytics

export const analytics = {
  track: (eventName: string, properties?: Record<string, any>) => {
    if (typeof window === 'undefined') return;

    // Vercel Analytics
    if (window.va) {
      window.va('track', eventName, properties);
    }

    // You can also add Google Analytics or other analytics services here
    if (window.gtag) {
      window.gtag('event', eventName, properties);
    }

    // Console log in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', eventName, properties);
    }
  },

  page: (path: string) => {
    if (typeof window === 'undefined') return;

    if (window.va) {
      window.va('page', path);
    }

    if (window.gtag) {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_ID, {
        page_path: path,
      });
    }
  },

  identify: (userId: string, traits?: Record<string, any>) => {
    if (typeof window === 'undefined') return;

    if (window.va) {
      window.va('identify', userId, traits);
    }

    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Identify:', userId, traits);
    }
  },
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    va?: (command: string, ...args: any[]) => void;
    gtag?: (...args: any[]) => void;
  }
}
