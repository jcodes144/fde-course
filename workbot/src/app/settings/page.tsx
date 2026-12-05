import type { Metadata } from "next";
import { io } from "next/cache";
import { Suspense } from "react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <Card className="mt-6 max-w-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Deployment
            <Suspense fallback={<Badge variant="secondary">…</Badge>}>
              <EnvironmentBadge />
            </Suspense>
          </CardTitle>
          <CardDescription>
            The environment this instance runs in and the commit it serves.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="flex gap-6 text-sm">
            <dt className="text-muted-foreground">Commit</dt>
            <dd className="font-mono">
              <Suspense fallback="…">
                <Commit />
              </Suspense>
            </dd>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}

// Read at request time, not build time, so the page shows what the running
// server has.
async function EnvironmentBadge() {
  await io();
  return <Badge variant="secondary">{config.environment}</Badge>;
}

async function Commit() {
  await io();
  return config.commit;
}
