import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobFit AI — Land interviews 3x faster",
  description:
    "Paste your resume and a job description. Get a tailored, recruiter-grade cover letter in 15 seconds.",
  openGraph: {
    title: "JobFit AI — Land interviews 3x faster",
    description:
      "Tailored cover letters in 15 seconds. Beat the ATS, land the interview.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
