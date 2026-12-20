import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <main>
      <PageHero
        crumb="404"
        title="Page"
        highlight="Not Found"
        text="Sorry, the page you are looking for doesn't exist or has been moved."
        primaryHref="/"
        primaryLabel="Back to Home"
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
        leftStats={[
          { value: "404", label: "Missing Page" },
          { value: "Home", label: "Start Again" },
        ]}
        rightStats={[
          { value: "AI", label: "Powered Systems" },
          { value: "R&D", label: "Research Driven" },
        ]}
        cards={[
          { title: "Home", text: "Return to the AstInnov homepage and continue exploring." },
          { title: "Services", text: "Browse AI, software, automation, vision, data and robotics work." },
          { title: "Contact", text: "Reach the team if you need help finding the right page." },
        ]}
        imageSrc="/assets/heroes/not-found.jpg"
        imageAlt="A glowing lime path fading into a dark digital space"
      />
    </main>
  );
}
