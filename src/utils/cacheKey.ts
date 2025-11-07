import invariant from 'tiny-invariant';
import { serverContext } from "@/utils/context";
import { CacheKey } from "@/edge";

export function cacheKey() {


    const key = serverContext<string>('cacheKey');
    invariant(key.value, 'CacheKey is required');

    return { ...CacheKey.decode(key.value), key: key.value };
}
