import { Suspense } from 'react'
import {Button, Server, Slow} from '@/components/main'
import { home } from '@/app/css'
import {connection} from "next/server";
import {serverContext} from "@/utils";


interface  Props {
    params: Promise<{cacheKey: string}>
}
export default async function({ params }: Props) {
    return (
        <Suspense>
            <Home params={params} />
        </Suspense>
    );
}



async function Home({params}: Props) {
    await connection()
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
