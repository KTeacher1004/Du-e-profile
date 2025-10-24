import './globals.css'

export const metadata = {
  title: 'Phạm Nguyễn Khánh Dư - E-Portfolio',
  description: 'Biotechnology Student E-Portfolio',
}

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}

