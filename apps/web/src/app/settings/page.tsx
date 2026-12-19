import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SettingsForm } from "@/components/settings-form";
import { authClient } from "@/lib/auth-client";

export default async function SettingsPage() {
  const session = await authClient.getSession({
    fetchOptions: {
      headers: await headers(),
      throw: true,
    },
  });

  // console.log("Settings Page Session:", session?.user?.email);

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-200px)] flex-col items-center justify-center px-4 py-20">
      <div className="w-full max-w-md space-y-6">
        <h1 className="text-center font-medium font-serif text-3xl">
          Settings
        </h1>
        <SettingsForm user={session.user} />
      </div>
    </div>
  );
}
