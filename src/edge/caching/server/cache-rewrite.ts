import join from 'url-join';
import { CacheKey } from '../cache-key';
import type { Options } from './types';
import type { EdgeRequest, EdgeResponse } from '../../next-use';

export class CacheRewrite {
    private readonly request: EdgeRequest;
    private readonly response: EdgeResponse;
    private cacheKey: CacheKey | null = null;
    private skip = false;

    constructor({ request, response, cacheKey, skip }: Options) {
        this.request = request;
        this.response = response;

        if (!this.shouldSkip(skip)) {
            this.cacheKey = cacheKey;
        }
    }

    private shouldSkip(skipFn?: Options['skip']) {
        const isApi = this.request.parsedUrl.pathname.startsWith('/api/');
        const isStatic = this.request.parsedUrl.pathname.startsWith('/_next/');
        const skip = isApi ||isStatic || Boolean(skipFn?.(this.request));
        this.skip = skip;

        return skip;
    }

    public rewrite() {
        if (this.skip) return;

        const newUrl = new URL(this.request.url);
        newUrl.pathname = join(
            '/',
            this.cacheKey?.encode(this.request) ?? CacheKey.cacheKeyId,
            this.request.parsedUrl.pathname.replace(/\/$/, '')
        );

        return this.response.rewrite(newUrl);
    }
}
