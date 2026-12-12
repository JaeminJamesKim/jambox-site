import { AppLanding, landingMetadata } from "@/components/app-landing";

export function generateMetadata() {
  return landingMetadata("sharelog");
}

export default function SharelogPage() {
  return <AppLanding app="sharelog" />;
}
