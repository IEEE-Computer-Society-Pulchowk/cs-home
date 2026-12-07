import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BackLink from "@/components/back-link";
import ApplyButton from "@/components/apply-button";
import { ROLES } from "@/data/roles";

export const dynamicParams = false;

export function generateStaticParams() {
  return ROLES.map((role) => ({ role: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ role: string }>;
}): Promise<Metadata> {
  const { role: slug } = await params;
  const role = ROLES.find((r) => r.slug === slug);
  return role
    ? { title: `${role.title} | Apply`, description: role.summary }
    : {};
}

export default async function RolePage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role: slug } = await params;
  const role = ROLES.find((r) => r.slug === slug);
  if (!role) notFound();

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackLink href="/apply" label="All roles" />

        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {role.kind} · 2027 Tenure
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">
          {role.title}
        </h1>
        <p className="text-lg text-gray-600">{role.summary}</p>

        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What you&rsquo;ll do</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            {role.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What we&rsquo;re looking for</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            {role.lookingFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <div className="mt-14 rounded-2xl bg-gray-900 p-8 text-center">
          <p className="text-white text-xl font-bold mb-2">Interested?</p>
          <p className="text-gray-400 mb-6">
            Choose &ldquo;{role.title}&rdquo; in the form and tell us why. You can apply for more than one role.
          </p>
          <ApplyButton label="Apply to the Club" />
        </div>
      </div>
    </div>
  );
}
