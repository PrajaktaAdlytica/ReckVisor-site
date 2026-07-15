import { SignInPanel } from "../components";

export const metadata = {
  title: "Sign In | ReckVisor",
  description: "Sign in to ReckVisor.",
};

export default function SignInPage() {
  return (
    <main className="signin-page">
      <SignInPanel />
    </main>
  );
}
