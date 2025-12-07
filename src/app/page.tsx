import {Suspense} from "react";
import {Slow, SlowCache} from "@/components/slow";
import {home} from "@/app/css";
import {connection} from "next/server";



export default async function() {
    return (
        <Suspense fallback={<p>LLLLL</p>}>
            <Home />
        </Suspense>
    );
}


async function Home() {
    await connection()

    return (
        <main style={home}>
            <Suspense fallback={<p>Loading...</p>}>
                <Slow timeout={2000}/>
            </Suspense>
            <Suspense fallback={<p>Loading cache...</p>}>
                <SlowCache timeout={5000}/>
            </Suspense>
        </main>
    )
}