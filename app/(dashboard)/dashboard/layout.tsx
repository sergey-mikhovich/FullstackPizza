export const metadata = {
    title: 'Dashboard',
    description: 'Some sensitive information',
}

export default function DashboardLayout({children}: {children: React.ReactNode}) {
    return (
        <html lang={'en'}>
            <body>{children}</body>
        </html>
    )
}