import './globals.css'

export const metadata = {
  title: 'LinguaTrip - 어학연수, 이제 똑똑하게 비교하세요 | 語学留学比較',
  description: '호주 영어 어학교 비교 · 리뷰 · 상담 플랫폼. 한국 · 일본 · 호주를 잇는 어학연수 서비스.',
  keywords: '어학연수, 호주, 영어, 어학원, 비교, language school, Australia, 語学留学, オーストラリア',
  openGraph: {
    title: 'LinguaTrip - Smart Language School Comparison',
    description: 'Compare Australian language schools with transparent prices, verified reviews, and weekend travel integration.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&family=Noto+Sans+JP:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
