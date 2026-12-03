
import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHome() {
  return (
    <div className="registration-container">
      <section className="registration-header">
        <h1>AIUB Course Registration</h1>
        <p>
          Welcome to the AIUB online course registration portal.
          Manage your courses and complete your registration.
        </p>
      </section>

      <section className="student-card">
        <h2>Student Information</h2>

        <div className="student-info">
          <div className="info-item">
            <label>Student Name</label>
            <strong>{student.name}</strong>
          </div>

          <div className="info-item">
            <label>Student ID</label>
            <strong>{student.id}</strong>
          </div>
        </div>

        <div style={{ marginTop: "20px" }}>
          <label>Completed Courses</label>
          <div className="course-details">
            {student.completed.map((course) => (
              <span key={course}>{course}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="registration-stats">
        <div className="registration-stat">
          <h3>Credit Limit</h3>
          <strong>{MAX_CREDITS}</strong>
        </div>

        <div className="registration-stat">
          <h3>Maximum Seats</h3>
          <strong>{MAX_SEATS}</strong>
        </div>

        <div className="registration-stat">
          <h3>Completed Courses</h3>
          <strong>{student.completed.length}</strong>
        </div>
      </section>

      <section className="rules-card">
        <h2>Registration Rules</h2>

        <ol className="rules-list">
          <li>
            <strong>No Duplicate Courses:</strong> A course
            cannot be registered more than once.
          </li>

          <li>
            <strong>Prerequisite Requirement:</strong> All
            prerequisites must be completed before registration.
          </li>

          <li>
            <strong>Seat Availability:</strong> Each course
            has a maximum capacity of 40 students.
          </li>

          <li>
            <strong>Credit Limit:</strong> Total registered
            credits cannot exceed 17.
          </li>
        </ol>
      </section>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <Link
          href="/registration/courses"
          className="registration-btn"
          style={{ textDecoration: "none", display: "inline-block" }}
        >
          Explore Offered Courses →
        </Link>
      </div>
    </div>
  );
}
