import {cacheKey} from "@/utils";

export function Server() {
    const locale = cacheKey().headers.get('x-petm-locale')

    return (
        <div>APP LOCALE is: {locale} </div>
    )
}