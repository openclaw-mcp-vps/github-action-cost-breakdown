import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Action Cost Breakdown – Track Actions Costs Per Repo & Workflow",
  description:
    "Analyze GitHub Actions usage and get detailed cost breakdowns by repository and workflow. Built for engineering teams and DevOps managers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="0205db84-649a-42d6-9565-8b57263669be"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
