import {ReactNode, Suspense} from 'react'

interface Props {
    children: ReactNode;
}
export default async function RootLayout({children}: Props) {
    return <Suspense>{children}</Suspense>;
}
