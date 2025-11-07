export const isStatic = (url: URL) =>
    ['_next/static', '_next/image', '/icons/', '/assets/', '/favicon.ico', '/manifest.json', '/robots.txt'].some(path =>
        url.pathname.includes(path)
    );
