export const metadata = {
  title: 'Synq — Learn anything. Retain everything.',
  description: 'AI study tools that actually work. Quizzes, study guides, spaced repetition, and more. Free forever on the essentials.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
