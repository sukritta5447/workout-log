"use client";

import { useState } from "react";

export default function AddNew() {
  const [exercise, setExercise] = useState("");

  function handleSubmit(formData: FormData) {
    console.log(Object.fromEntries(formData.entries()));
  }
  
  return (
    <form action={handleSubmit} className="flex w-64 flex-col gap-3">
      <label className="flex flex-col">
        Exercise
        <select
          name="exercise"
          value={exercise}
          onChange={(e) => setExercise(e.target.value)}
          className="border p-2"
        >
          <option value="">Select an exercise</option>
          <option value="running">Running</option>
          <option value="cycling">Cycling</option>
          <option value="swimming">Swimming</option>
        </select>
      </label>
      <label className="flex flex-col">
        Duration (minutes)
        <input name="duration" type="number" min="1" required className="border p-2" />
      </label>
      <label className="flex flex-col">
        Calories burned
        <input name="calories" type="number" min="0" className="border p-2" />
      </label>
      <button type="submit" className="rounded bg-blue-500 px-4 py-2 text-white">
        Save
      </button>
    </form>
  )
}