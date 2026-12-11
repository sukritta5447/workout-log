"use client";

import { useState } from "react";

export default function SummaryDashboard() {
  const [summary, setSummary] = useState({
    totalWorkouts: 0,
    totalDuration: 0,
    totalCaloriesBurned: 0,
  });

    return (
        <div className="flex flex-col items-center justify-center gap-4">
            <h1 className="text-2xl font-bold">Summary Dashboard</h1>
            <div className="flex flex-col gap-2">
                <p>Total Workouts: {summary.totalWorkouts}</p>
                <p>Total Duration: {summary.totalDuration} minutes</p>
                <p>Total Calories Burned: {summary.totalCaloriesBurned} kcal</p>
            </div>
        </div>
    );
}