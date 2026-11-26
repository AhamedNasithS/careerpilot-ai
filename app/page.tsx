import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import StatsCards from "@/components/dashboard/StatsCards";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentAnalysis from "@/components/dashboard/RecentAnalysis";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      <WelcomeBanner />
      <StatsCards />
      <QuickActions />
      <RecentAnalysis />
    </div>
  );
}