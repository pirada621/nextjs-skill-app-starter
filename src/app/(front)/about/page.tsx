import Link from "next/link";
import AppLoading from "../components/app-loading";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

async function ApiVersion() {
  const response = await fetch('https://api.codingthailand.com/api/version');
  const apiInfo = await response.json();

  return (
    <div className="space-y-2">
      <p className="text-muted-foreground">API Version</p>
      <p className="text-3xl font-semibold text-primary">{apiInfo.data.version}</p>
    </div>
  );
}

// http://localhost:3000/about
export default function AboutPage() {
  return (
    <main className="flex min-h-[calc(100dvh-4rem)] items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md text-center">
        <CardContent className="flex flex-col items-center gap-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About Us</h1>
          <hr className="w-16 border-t-2 border-primary" />
          <Suspense fallback={ <AppLoading /> }>
            <ApiVersion />
          </Suspense>
          <Button asChild size="lg">
            <Link href="/">Home Page</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
