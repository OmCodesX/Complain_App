import { useState } from "react";
import { HomePage } from "./components/home-page";
import { MyComplaintsPage } from "./components/my-complaints-page";
import { ProfilePage } from "./components/profile-page";
import { SettingsPage } from "./components/settings-page";
import { HelpPage } from "./components/help-page";
import { AppFooter } from "./components/app-footer";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "complaints":
        return <MyComplaintsPage />;
      case "profile":
        return <ProfilePage />;
      case "settings":
        return <SettingsPage />;
      case "help":
        return <HelpPage />;
      default:
        return <HomePage />;
    }
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case "home":
        return "ComplaintApp";
      case "complaints":
        return "My Complaints";
      case "profile":
        return "Profile";
      case "settings":
        return "Settings";
      case "help":
        return "Help & Support";
      default:
        return "ComplaintApp";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b bg-background px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">{getPageTitle()}</h1>
          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
            <span className="text-sm font-medium">A</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {renderCurrentPage()}
      </main>

      {/* Footer Navigation */}
      <AppFooter currentPage={currentPage} onPageChange={setCurrentPage} />
    </div>
  );
}