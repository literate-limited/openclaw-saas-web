import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenClaw SaaS - Your Own AI Employee",
  description: "Deploy a smart AI agent to your Telegram, Slack, or WhatsApp. We handle deployment, security, training, and monitoring.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
