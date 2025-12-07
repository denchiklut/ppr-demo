import { NextUse } from './edge';
import { cacheKey, locale } from './edge/server';

export default function proxy(request: Request) {
    return new NextUse({ request })
        .use(locale)
        .use(cacheKey)
        .run();
}
