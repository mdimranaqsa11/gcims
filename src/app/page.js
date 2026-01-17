import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import TopCourseCards from "@/components/TopCourseCards";
import CMEcard from "@/components/CMEcard";
import Footer from "@/components/Footer";
import RecommendedCourses from "@/components/RecommendedCourses";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <HeroSection />
      <TopCourseCards />
      <RecommendedCourses />
      <CMEcard />
    </main>
  );
}
