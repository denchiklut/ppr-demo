import type { EdgeRequest } from './request';
import type { EdgeResponse } from './response';

export type Middleware = (
    request: EdgeRequest,
    response: EdgeResponse,
) => Promise<unknown> | unknown;

export type Props = {
    request: Request;
    response?: Response;
};
