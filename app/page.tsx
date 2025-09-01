import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">School Directory</h1>
        <div className="flex gap-3">
          <Link className="px-4 py-2 rounded-xl bg-black text-white" href="/addSchool">Add School</Link>
          <Link className="px-4 py-2 rounded-xl border" href="/showSchools">Show Schools</Link>
        </div>
      </div>
    </main>
  );
}
