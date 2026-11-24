import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers & Open Engineering Positions",
  description:
    "Explore open engineering, AI/ML, and embedded systems roles at InnoShri Technologies. Work on critical infrastructure intelligence in Pune, India.",
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
