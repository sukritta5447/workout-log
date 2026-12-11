// page for adding new log including form and validation
// track workouts and other health-related activities

import AddNew from "@/components/new-log/AddNew";

export default function NewLog() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Add New Log</h1>
      <AddNew />
    </div>
  );
}