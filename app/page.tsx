import { redirect } from "next/navigation";
import { LANDING_PATH } from "@/lib/seo";

export default function SplashPage() {
  redirect(LANDING_PATH);
}
