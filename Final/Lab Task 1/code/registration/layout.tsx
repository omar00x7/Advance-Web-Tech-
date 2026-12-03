
import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="registration-page">
      <nav className="registration-nav">
        <div className="registration-brand">
          AIUB REGISTRATION
        </div>

        <div className="registration-nav-links">
          <Link href="/registration">Home</Link>
          <Link href="/registration/courses">Courses</Link>
          <Link href="/registration/register">Register</Link>
        </div>
      </nav>

      <main>{children}</main>
    </div>
  );
}
