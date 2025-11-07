import type { CacheKey } from '../cache-key';
import type { EdgeRequest, EdgeResponse } from '../../next-use';

export interface Options {
    request: EdgeRequest;
    response: EdgeResponse;
    skip?: (request: EdgeRequest) => boolean;
    cacheKey: CacheKey;
}
