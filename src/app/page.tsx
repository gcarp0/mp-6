import LoginForm from "../components/LoginForm";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-400 to-green-700 text-white">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-white text-xl font-semibold">
          Welcome!
        </h1>
        <LoginForm />
      </div>
    </div>
  );
}