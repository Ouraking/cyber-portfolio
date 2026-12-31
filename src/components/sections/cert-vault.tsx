"use client";

import { useState } from "react";

import { FilterBar } from "@/components/ui/filter-bar";
import {
  certDisplayName,
  groupEarnedByVendor,
  upcomingCertifications,
} from "@/data/certifications";

const GROUPS = groupEarnedByVendor();
const UPCOMING = "In progress and next";
const FILTERS = ["All", ...GROUPS.map((group) => group.label), UPCOMING].map(
  (label) => ({ value: label, label })
);

interface Entry {
  group: string;
  name: string;
  vendor: string;
  status: string;
  note?: string;
}

const ENTRIES: Entry[] = [
  ...GROUPS.flatMap((group) =>
    group.items.map((cert) => ({
      group: group.label,
      name: certDisplayName(cert, group),
      vendor: cert.vendor,
      status: "Earned",
    }))
  ),
  ...upcomingCertifications().map((cert) => ({
    group: UPCOMING,
    name: cert.name,
    vendor: cert.vendor,
    status: cert.status === "in-progress" ? "In progress" : "Planned",
    note: cert.note,
  })),
];

export function CertVault() {
  const [filter, setFilter] = useState("All");
  const shown = ENTRIES.filter(
    (entry) => filter === "All" || entry.group === filter
  );

  return (
    <>
      <FilterBar
        label="Filter certifications"
        options={FILTERS}
        value={filter}
        onChange={setFilter}
      />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {shown.map((cert) => (
          <li
            key={`${cert.vendor}-${cert.name}`}
            className={`rounded-lg border border-border p-3.5 ${
              cert.note ? "sm:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-foreground">{cert.name}</p>
                <p className="mt-0.5 font-mono text-xs text-muted">
                  {cert.vendor}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                  cert.status === "Earned"
                    ? "bg-success/10 text-success"
                    : "bg-surface-2 text-foreground-2"
                }`}
              >
                {cert.status}
              </span>
            </div>
            {cert.note && (
              <p className="mt-2 text-sm text-foreground-2">{cert.note}</p>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
