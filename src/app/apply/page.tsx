import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import PageHeader from "@/components/page-header";
import ApplyButton from "@/components/apply-button";
import { ROLES } from "@/data/roles";

export const metadata: Metadata = {
  title: "Apply to the Club",
  description:
    "Applications are open for officers, leads, and team members of IEEE Computer Society Pulchowk SBC for the 2027 tenure.",
};

export default function ApplyPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          title="Join the 2027 Committee"
          subtitle="Applications are open for officers, leads, and team members. Read about each role, then apply with one form. You can pick more than one role. Shortlisted applicants are interviewed by the previous committee."
        >
          <div className="mt-8">
            <ApplyButton />
          </div>
        </PageHeader>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <Link
              key={role.slug}
              href={`/apply/${role.slug}`}
              className="group flex flex-col rounded-2xl border border-gray-200 p-6 hover:border-ieee-cs-orange hover:shadow-lg transition-[border-color,box-shadow] duration-200"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                {role.kind}
              </span>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{role.title}</h2>
              <p className="text-gray-600 text-sm mb-6 grow">{role.summary}</p>
              <span className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-black text-white font-semibold group-hover:bg-ieee-cs-orange group-hover:text-black transition-colors">
                View Role Description
                <FaArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <ApplyButton label="Apply to the Club" />
          <p className="text-sm text-gray-500 mt-4">
            Questions? Email{" "}
            <a href="mailto:ieeecs@pcampus.edu.np" className="underline hover:text-black">
              ieeecs@pcampus.edu.np
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
