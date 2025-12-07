import type { ReactNode } from 'react'
import { body } from "@/app/css";


interface Props {
    children: ReactNode;
}
export default function RootLayout({children}: Props) {
    return (
        <html lang="en">
            <body style={body}>
                {children}
            </body>
        </html>
    );
}
