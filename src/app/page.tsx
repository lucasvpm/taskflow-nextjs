import { HomeNavbar } from "@/components/home/home-navbar";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturesSection } from "@/components/home/features-section";
import { StatsSection } from "@/components/home/stats-section";
import { HowItWorksSection } from "@/components/home/how-it-works-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CTASection } from "@/components/home/cta-section";
import { HomeFooter } from "@/components/home/home-footer";

export default function HomePage() {
	return (
		<>
			<HomeNavbar />
			<main className="pt-14">
				<HeroSection />
				<section id="features">
					<FeaturesSection />
				</section>
				<StatsSection />
				<section id="how-it-works">
					<HowItWorksSection />
				</section>
				<section id="testimonials">
					<TestimonialsSection />
				</section>
				<CTASection />
			</main>
			<HomeFooter />
		</>
	);
}
