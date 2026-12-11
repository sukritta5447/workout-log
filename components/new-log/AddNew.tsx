"use client";

export default function AddNew() {
  function handleSubmit(formData: FormData) {
    console.log(Object.fromEntries(formData.entries()));
  }
  
  return (
    <form action={handleSubmit} className="flex w-64 flex-col gap-3">
      <label className="flex flex-col">
        Exercise
        <input name="exercise" required className="border p-2" />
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