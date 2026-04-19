import { auth } from "../api/auth/auth.js";
import { redirect } from "next/navigation";
import Logout from "@/components/Logout";

const HomePage = async () => {
  const session = await auth();

  if (!session?.user) redirect("/");

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-300 via-green-500 to-green-700 px-6">
      <div className="w-full max-w-md rounded-3xl bg-black backdrop-blur-md border border-white/30 shadow-2xl p-8 flex flex-col items-center text-center gap-4">

        <h1 className="text-3xl font-bold text-white">
          Welcome {session.user.name}!
        </h1>

        <p className="text-white/90">
          You are currently logged in
        </p>

        {session.user.email && (
          <p className="text-sm text-white bg-white/20 px-4 py-2 rounded-full">
            {session.user.email}
          </p>
        )}

        <Logout />
      </div>
    </main>
  );
};

export default HomePage;