
import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div className="registration-container">
      <section className="registration-header">
        <h1>Offered Courses</h1>
        <p>Explore all courses available for this semester.</p>
      </section>

      <div className="course-table-wrapper">
        <table className="course-table">
          <thead>
            <tr>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Details</th>
            </tr>
          </thead>

          <tbody>
            {initialCourses.map((course) => {
              const isFull = course.enrolled >= MAX_SEATS;

              return (
                <tr key={course.code}>
                  <td>
                    <strong>{course.code}</strong>
                  </td>

                  <td>{course.name}</td>

                  <td>{course.credits}</td>

                  <td>
                    {course.prereq.length > 0
                      ? course.prereq.join(", ")
                      : "None"}
                  </td>

                  <td>
                    {course.enrolled}/{MAX_SEATS}
                  </td>

                  <td>
                    {isFull ? (
                      <span className="status-badge status-full">
                        FULL
                      </span>
                    ) : (
                      <span className="status-badge status-available">
                        {MAX_SEATS - course.enrolled} Seats Left
                      </span>
                    )}
                  </td>

                  <td>
                    <Link
                      href={`/registration/courses/${course.code.replace(" ", "-")}`}
                      className="registration-btn"
                      style={{
                        textDecoration: "none",
                        display: "inline-block",
                        padding: "8px 12px",
                      }}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "25px" }}>
        <Link
          href="/registration/register"
          className="registration-btn"
          style={{ textDecoration: "none", display: "inline-block" }}
        >
          Go to Registration →
        </Link>
      </div>
    </div>
  );
}
