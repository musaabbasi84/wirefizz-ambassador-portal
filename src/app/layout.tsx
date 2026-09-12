import './globals.css'; import type { Metadata } from 'next';
export const metadata:Metadata={title:'WireFizz Ambassador Portal',description:'Lead, project and commission management for WireFizz Campus Ambassadors'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
