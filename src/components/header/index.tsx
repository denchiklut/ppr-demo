import { fetchHeaderData } from '@/api'
import { header as css } from '@/app/css'
import { cacheLife, cacheTag} from "next/cache";


export async function Header() {
    'use cache';
    const headerData = await fetchHeaderData()
    console.log('RENDERING HEADER')
    cacheLife({expire: 60, stale: 0})
    cacheTag('header')

    return (
        <nav style={css}>
            Header {'>'} fetch-{headerData.ms} -- Data {headerData.random}
        </nav>
    )

}
