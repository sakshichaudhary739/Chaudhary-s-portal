import { WelcomeWidget } from "@/components/dashboard/widgets/welcome-widget";
import { StatsCards } from "@/components/dashboard/widgets/stats-cards";
import { EventsWidget } from "@/components/dashboard/widgets/events-widget";
import { ActivityFeed } from "@/components/dashboard/widgets/activity-feed";
import { NotesWidget } from "@/components/dashboard/widgets/notes-widget";
import { FinancialTracker } from "@/components/dashboard/widgets/financial-tracker";
export const metadata = {
  title: "Dashboard | Chaudhary Family Portal",
  description: "Your personalized family dashboard.",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      {/* Header Widget */}
      <WelcomeWidget />
      
      {/* Stats row */}
      <StatsCards />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 space-y-6 md:space-y-8">
          <ActivityFeed />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <NotesWidget />
            <FinancialTracker />
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <EventsWidget />
        </div>
      </div>
    </div>
  );
}
