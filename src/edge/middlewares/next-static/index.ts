import type { EdgeRequest, EdgeResponse } from '../../next-use';
import { isStatic } from '../../utils';

export function nextStatic(request: EdgeRequest, response: EdgeResponse) {
    if (isStatic(request.parsedUrl)) {
        return response.sendRewrite(request.url, { request });
    }
}
