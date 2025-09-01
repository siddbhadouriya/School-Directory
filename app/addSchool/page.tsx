"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  contact: z.string().regex(/^\d{7,15}$/, "Enter 7-15 digit number"),
  email_id: z.string().email("Invalid email"),
  image: z
    .any()
    .refine((files) => files && files.length === 1, "Image is required")
    .refine(
      (files) => {
        if (!files || files.length === 0) return false;
        const file = files[0];
        return ["image/jpeg", "image/png", "image/webp"].includes(file.type);
      },
      "Allowed: JPG/PNG/WEBP"
    ),
});

type FormValues = z.infer<typeof schema>;

export default function AddSchoolPage() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setMessage(null);
    const form = new FormData();
    form.append("name", data.name);
    form.append("address", data.address);
    form.append("city", data.city);
    form.append("state", data.state);
    form.append("contact", data.contact);
    form.append("email_id", data.email_id);
    form.append("image", data.image[0]);

    try {
      const res = await fetch("/api/schools/upload", {
        method: "POST",
        body: form,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      setMessage("School added successfully!");
      reset();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
      setMessage(e.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-3xl p-6">
        <h1 className="text-2xl font-semibold mb-6">Add School</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 bg-white p-6 rounded-2xl shadow">
          <div className="grid gap-1">
            <label className="font-medium">School Name</label>
            <input className="border rounded px-3 py-2" placeholder="Ex: Greenwood High" {...register("name")} />
            {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
          </div>

          <div className="grid gap-1">
            <label className="font-medium">Address</label>
            <input className="border rounded px-3 py-2" placeholder="Street, Area" {...register("address")} />
            {errors.address && <p className="text-sm text-red-600">{errors.address.message}</p>}
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="grid gap-1">
              <label className="font-medium">City</label>
              <input className="border rounded px-3 py-2" {...register("city")} />
              {errors.city && <p className="text-sm text-red-600">{errors.city.message}</p>}
            </div>
            <div className="grid gap-1">
              <label className="font-medium">State</label>
              <input className="border rounded px-3 py-2" {...register("state")} />
              {errors.state && <p className="text-sm text-red-600">{errors.state.message}</p>}
            </div>
            <div className="grid gap-1">
              <label className="font-medium">Contact</label>
              <input className="border rounded px-3 py-2" inputMode="numeric" {...register("contact")} />
              {errors.contact && <p className="text-sm text-red-600">{errors.contact.message}</p>}
            </div>
          </div>

          <div className="grid gap-1">
            <label className="font-medium">Email</label>
            <input className="border rounded px-3 py-2" type="email" {...register("email_id")} />
            {errors.email_id && <p className="text-sm text-red-600">{errors.email_id.message}</p>}
          </div>

          <div className="grid gap-1">
            <label className="font-medium">School Image</label>
            <input className="border rounded px-3 py-2" type="file" accept="image/*" {...register("image")} />
            {errors.image && <p className="text-sm text-red-600">{errors.image.message as string}</p>}
          </div>

          <button
            disabled={submitting}
            className="mt-2 inline-flex items-center justify-center rounded-xl px-4 py-2 font-medium bg-black text-white hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save School"}
          </button>

          {message && (
            <p className={`text-sm ${message.includes("success") ? "text-green-700" : "text-red-700"}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
