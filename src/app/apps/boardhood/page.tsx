import { AppLanding, landingMetadata } from "@/components/app-landing";

export function generateMetadata() {
  return landingMetadata("boardhood");
}

export default function BoardhoodPage() {
  return <AppLanding app="boardhood" />;
}
