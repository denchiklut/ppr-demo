import { cache } from 'react';

/**
 * Tiny wrapper around cache to have request-scoped context for server components.
 * @see: https://dev.to/jdgamble555/easy-context-in-react-server-components-rsc-1mdf
 */

const context = cache(() => new Map());

export const serverContext = <T>(key: string, defaultValue?: T) => {
    const global = context();

    if (defaultValue !== undefined) {
        global.set(key, defaultValue);
    }

    return {
        get value() {
            return global.get(key);
        },
        set value(v: T) {
            global.set(key, v);
        },
    };
};
