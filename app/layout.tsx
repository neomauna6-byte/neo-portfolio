import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neo Maunatlala | Cybersecurity Analyst",
  description:
    "Cybersecurity Analyst with hands-on experience in security monitoring, alert triage, incident response, and SIEM/EDR platforms within MSP environments.",
  keywords: ["Cybersecurity Analyst","SOC","SIEM","Threat Detection","Blue Team","Neo Maunatlala","Cape Town"],
  authors: [{ name: "Neo Maunatlala" }],
  openGraph: {
    title: "Neo Maunatlala | Cybersecurity Analyst",
    description: "Security monitoring, threat detection, and incident response professional based in Cape Town.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#0c0c0c" />
      </head>
      <body>{children}</body>
    </html>
  );
}
