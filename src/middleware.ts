import { NextUse } from './edge';
import { cacheKey, locale } from './edge/server';

export default function middleware(request: Request) {
    return new NextUse({ request })
        .use(locale)
        .use(cacheKey)
        .run();
}

export const config = {
    matcher: [
        {
            source: '/(.*)',
            missing: [{ type: 'header', key: 'x-petm-vercel-traffic-splitter' }],
        },
    ],
};
