import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Job Application",
  description:
    "Submit your candidate profile and resume for open roles at InnoShri Technologies Pune.",
};

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
