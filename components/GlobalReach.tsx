import { ScrollGlobe, type ScrollGlobeStep } from "@/components/ui/scroll-globe";

const steps: ScrollGlobeStep[] = [
  {
    id: "global-hero",
    title: "Built from anywhere, for everywhere",
    description:
      "Dev Technology ships software for clients across continents. Distributed teams, cloud-native delivery, and a workflow that doesn't care what timezone you're in.",
    globe: { x: 0, scale: 1 },
  },
  {
    id: "global-clients",
    title: "Trusted across borders",
    description:
      "From local startups to international teams, we've shipped platforms that run on every major cloud and reach users on every continent.",
    globe: { x: 8, scale: 1.22 },
  },
  {
    id: "global-capability",
    title: "One accountable partner",
    description:
      "Software, cloud infrastructure, AI and DevOps under one roof. No handoffs between vendors, no gaps between teams.",
    features: [
      { title: "Cloud-native by default", description: "AWS, Azure and Google Cloud deployments built for scale from day one." },
      { title: "AI-powered delivery", description: "Machine learning and automation woven into the products we ship." },
      { title: "24/7 support", description: "Engineering support that doesn't stop when the sun goes down somewhere in the world." },
    ],
    globe: { x: 0, scale: 0.82 },
  },
];

export default function GlobalReach() {
  return <ScrollGlobe steps={steps} className="tone-forest" />;
}
