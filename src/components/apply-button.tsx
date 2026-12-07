import { FaExternalLinkAlt } from "react-icons/fa";
import { APPLY_FORM_URL } from "@/data/roles";

export default function ApplyButton({ label = "Apply Now" }: { label?: string }) {
  return (
    <a
      href={APPLY_FORM_URL}
      target="_blank"
      rel="noreferrer"
      title="Opens the application form in a new tab"
      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-ieee-cs-orange text-black rounded-full text-lg font-bold shadow-lg shadow-ieee-cs-orange/30 hover:bg-amber-400 transition-[translate,scale,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.97]"
    >
      {label}
      <FaExternalLinkAlt size={16} className="opacity-70" />
    </a>
  );
}
