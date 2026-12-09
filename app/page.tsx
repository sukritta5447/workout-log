import Navbar from "@/components/layout/navbar";
import SummaryDashboard from "@/components/summary/summary-dashboard";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Welcome to Workout Log</h1>
        <p className="text-center text-lg">
          Track your workouts, monitor your progress, and achieve your fitness goals with ease.
        </p>
      </div>
      <SummaryDashboard />
    </>
  )
}
