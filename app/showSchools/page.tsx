/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";

// ✅ Helper function to fetch schools
async function getSchools() {
  try {
    const res = await fetch("http://localhost:3000/api/schools", {
      cache: "no-store", // always fresh data
    });

    if (!res.ok) {
      throw new Error("Failed to fetch schools");
    }

    return res.json();
  } catch (error) {
    console.error("Error fetching schools:", error);
    return [];
  }
}

// ✅ Page Component
export default async function ShowSchoolsPage() {
  const schools = await getSchools();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl p-6">
        <h1 className="text-2xl font-semibold mb-6">Schools</h1>

        {/* Empty state */}
        {(!schools || schools.length === 0) && (
          <p className="text-gray-600">
            No schools yet. Add one from <code>/addSchool</code>.
          </p>
        )}

        {/* Schools Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {schools?.map((s: any) => (
            <div
              key={s.id}
              className="bg-white rounded-2xl shadow hover:shadow-md transition"
            >
              {/* School Image */}
              <div className="relative w-full h-48">
                <Image
                  src={
                    s.image && s.image.startsWith("/")
                      ? s.image
                      : "/schoolImages/placeholder.png"
                  }
                  alt={s.name}
                  fill
                  className="object-cover rounded-t-2xl"
                />
              </div>

              {/* School Details */}
              <div className="p-4">
                <h2 className="font-semibold text-lg line-clamp-1">
                  {s.name}
                </h2>
                <p className="text-sm text-gray-700 line-clamp-2">
                  {s.address}
                </p>
                <p className="text-sm text-gray-500 mt-1">{s.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
