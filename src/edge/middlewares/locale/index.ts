import type { EdgeRequest, EdgeResponse } from '../../next-use';

export function locale(req: EdgeRequest, _: EdgeResponse) {
    const isCA = ['ca.vercel.app', 'petsmart.ca'].some(h => req.parsedUrl.hostname.endsWith(h));
    req.headers.set('x-petm-locale', isCA ? 'en-CA' : 'en-US');
}
