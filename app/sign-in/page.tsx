import { SignInPanel } from "../components";

export const metadata = {
  title: "Sign In | Rackvisor",
  description: "Sign in to Rackvisor.",
};

export default function SignInPage() {
  return (
    <main className="signin-page">
      <SignInPanel />
    </main>
  );
}
