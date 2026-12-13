import AddNew from "@/components/new-log/AddNew";

export default function NewLogPage() {
    return (
        <>
            <div className="flex flex-col items-center justify-center gap-4 py-8">
                <h1 className="text-2xl font-bold">Add New Workout Log</h1>
                <AddNew />
            </div>
        </>
    );
}
