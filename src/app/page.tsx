import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LandingPage from "@/components/home/landing-page";
import { ROUTES } from "@/lib/constants/routes";
import { DEMO_SESSION_COOKIE } from "@/lib/repositories/mock-creator-repository";

export const instant = false;

export default async function HomePage() {
  const cookieStore = await cookies();
  if (cookieStore.has(DEMO_SESSION_COOKIE)) {
    redirect(ROUTES.dashboard.bookings);
  }

  return <LandingPage />;
}
