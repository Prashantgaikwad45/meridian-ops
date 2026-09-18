import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Meridian Ops — Business Operating System', description: 'AI-powered operations workspace for Indian MSMEs', manifest: '/manifest.webmanifest' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
