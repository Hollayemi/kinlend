import Link from "next/link";
import { siteConfig } from "@/config/site";

/** Inline link used next to every consent checkbox. */
export function PrivacyLink() {
  return (
    <Link href={siteConfig.routes.privacy} className="font-semibold underline underline-offset-2">
      Privacy Policy
    </Link>
  );
}
