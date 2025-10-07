// app/dashboard/page.tsx
import { redirect } from "next/navigation";

import SignOutBtn from "@/components/sign-out-button/SignOutBtn";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
export default async function DashBoardPage() {
  // If Better Auth is same-origin, this works directly:
 const session = await auth.api.getSession({ headers: headers() });



  // If your auth is on a different origin or behind a proxy, forward headers:
  // import { headers } from "next/headers";
  // const session = await auth.api.getSession({ headers: headers() });

  if (!session) {
    redirect("/sign-in?next=/dashboard");
  }

  const user = session.user; // { id, email, name, image, ... }
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">Dashboard</h1>

      <div className="flex items-center gap-4 mb-6">
        {user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.image} alt="Avatar" className="w-12 h-12 rounded-full border border-white/20" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-white/10 grid place-items-center">
            <span className="text-sm">NA</span>
          </div>
        )}
        <div>
          <p className="text-lg leading-tight">{user.name ?? "User"}</p>
          <p className="text-sm text-white/70">{user.email}</p>
          <p className="text-xs text-white/50">ID: {user.id}</p>
        </div>
      </div>

      {/* Sign-out */}
      <SignOutBtn />

      <p className="text-lg mb-8">Welcome to your dashboard page.</p>

      <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
        <ul className="space-y-4">
          <li className="flex items-center">
            <span className="bg-blue-600 rounded-full w-3 h-3 mr-2"></span>
            <span>Profile</span>
          </li>
          <li className="flex items-center">
            <span className="bg-green-600 rounded-full w-3 h-3 mr-2"></span>
            <span>Settings</span>
          </li>
          <li className="flex items-center">
            <span className="bg-purple-600 rounded-full w-3 h-3 mr-2"></span>
            <span>Notifications</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
