import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Hero from "./components/Hero";
import DashboardCards from "./components/DashboardCards";
import JobBoard from "./components/JobBoard";
import Analytics from "./components/Analytics";
import AIWriter from "./components/AIWriter";
import ResumeManager from "./components/ResumeManager";
import InterviewPrep from "./components/InterviewPrep";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Topbar />
        <Hero/>
        <DashboardCards/>
        <JobBoard/>
        <Analytics/>
        <AIWriter/>
        <ResumeManager/>
        <InterviewPrep/>
      </main>
    </div>
  );
}

export default App;