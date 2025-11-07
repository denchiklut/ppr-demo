import { Suspense } from 'react'
import {Button, Server, Slow} from '@/components/main'
import {serverContext} from "@/utils";
import { home } from '@/app/css'


interface  Props {
    params: Promise<{cacheKey: string}>
}
export default function HomePage({ params }: Props) {
    return (
        <Suspense fallback={<p>Loading home...</p>}   >
            <Home params={params} />
        </Suspense>
    );
}



async function Home({ params}: Props) {
    serverContext('cacheKey', (await params).cacheKey);

    return (
        <main style={home}>
            <Button/>
            <Server/>
            <Suspense fallback={<p>Loading...</p>}>
                <Slow timeout={5000}/>
            </Suspense>
        </main>
    )
}
