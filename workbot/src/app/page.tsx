import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const teams = [
  {
    name: "Operations",
    description:
      "Answers policy questions and files requests from any channel.",
  },
  {
    name: "Finance",
    description:
      "Explains invoices and expense rules, and tracks what needs approval.",
  },
  {
    name: "Support",
    description:
      "Drafts replies from the knowledge base, with sources, for a person to send.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        An assistant for the teams that keep a company running
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">
        WorkBot answers questions, files requests and runs workflows for
        operations, finance and support teams, and for the customers they serve.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/settings" className={buttonVariants({ size: "lg" })}>
          Open settings
          <ArrowRight data-icon="inline-end" />
        </Link>
        {/* A plain link: /api/health is JSON, not a page to prefetch. */}
        <a
          href="/api/health"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Health check
        </a>
      </div>
      <ul className="mt-16 grid gap-4 sm:grid-cols-3">
        {teams.map((team) => (
          <li key={team.name}>
            <Card size="sm" className="h-full">
              <CardHeader>
                <CardTitle>{team.name}</CardTitle>
                <CardDescription>{team.description}</CardDescription>
              </CardHeader>
            </Card>
          </li>
        ))}
      </ul>
    </main>
  );
}
