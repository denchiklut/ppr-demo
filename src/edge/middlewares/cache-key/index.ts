import type { EdgeRequest, EdgeResponse } from '../../next-use';
import { CacheRewrite } from '../../caching/server';
import { CacheKey } from '../../caching';

export function cacheKey(request: EdgeRequest, response: EdgeResponse) {
    const cacheRewrite = new CacheRewrite({
        request,
        response,
        cacheKey: new CacheKey()
            .addHeaders('x-petm-ts-debug', 'x-petm-locale', 'x-petm-device', 'x-petm-bot')
            .addCookies('preview-date', 'x-petm-preview', 'x-petm-devtools', 'x-petm-decisions'),
    });

    return cacheRewrite.rewrite();
}
