
import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetails({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const missingPrerequisite = course.prereq.find(
    (p) => !student.completed.includes(p)
  );

  const isEligible = !missingPrerequisite;
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <div className="registration-container">
      <section className="registration-header">
        <h1>Course Details</h1>
        <p>View course information and your registration eligibility.</p>
      </section>

      <section className="student-card">
        <div className="course-code">{course.code}</div>

        <h2>{course.name}</h2>

        <div className="course-details">
          <p><strong>Course Code:</strong> {course.code}</p>
          <p><strong>Course Name:</strong> {course.name}</p>
          <p><strong>Credits:</strong> {course.credits}</p>
          <p>
            <strong>Prerequisites:</strong>{" "}
            {course.prereq.length > 0
              ? course.prereq.join(", ")
              : "None"}
          </p>
          <p>
            <strong>Enrolled Students:</strong>{" "}
            {course.enrolled}/{MAX_SEATS}
          </p>
          <p>
            <strong>Available Seats:</strong>{" "}
            {MAX_SEATS - course.enrolled}
          </p>
        </div>
      </section>

      <section className="rules-card">
        <h2>Eligibility Status</h2>

        {isEligible ? (
          <div>
            <span className="status-badge status-eligible">
              Eligible
            </span>
            <p style={{ marginTop: "15px" }}>
              You have completed all prerequisites for this course.
            </p>
          </div>
        ) : (
          <div>
            <span className="status-badge status-ineligible">
              Not Eligible
            </span>
            <p style={{ marginTop: "15px" }}>
              Missing prerequisite: {missingPrerequisite}
            </p>
          </div>
        )}

        {isFull && (
          <p style={{ color: "#dc2626", marginTop: "15px" }}>
            This course is FULL (40/40).
          </p>
        )}
      </section>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <Link
          href="/registration/courses"
          className="registration-btn"
          style={{ textDecoration: "none" }}
        >
          Back to Courses
        </Link>

        <Link
          href="/registration/register"
          className="registration-btn"
          style={{ textDecoration: "none" }}
        >
          Go to Registration
        </Link>
      </div>
    </div>
  );
}
