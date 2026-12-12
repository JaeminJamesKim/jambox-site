import { AppLanding, landingMetadata } from "@/components/app-landing";

export function generateMetadata() {
  return landingMetadata("coffeenchat");
}

export default function CoffeenChatPage() {
  return <AppLanding app="coffeenchat" />;
}
