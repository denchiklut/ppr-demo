import { cacheLife } from "next/cache";

interface Props {
    timeout: number;
}
export async function Slow({timeout}: Props) {
    'use cache'
    const data = await fetch(`http://localhost:3005?ms=${timeout}`).then(res => res.json());
    cacheLife({ expire: 5 })

    return <p>Slow {'>'} fetch-{data.ms} -- Data {data.random}</p>
}


export async function SlowCache({timeout}: Props) {
    'use cache: remote'
    const data = await fetch(`http://localhost:3005?ms=${timeout}`).then(res => res.json());
    cacheLife({ expire: 8 })

    return <p>Slow {'>'} fetch-{data.ms} -- Data {data.random}</p>
}

