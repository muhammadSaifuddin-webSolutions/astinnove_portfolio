import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <main>
      <PageHero
        crumb="404"
        title="Page Not Found"
        text="Sorry, the page you are looking for doesn't exist or has been moved."
      />
      <section className="py-16 text-center">
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </section>
    </main>
  );
}
