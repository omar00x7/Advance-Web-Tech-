
"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS } from "../data";

type Course = (typeof initialCourses)[number];

type Message = {
  text: string;
  type: "success" | "error";
};

function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <div className="course-card">
      <div className="course-code">{course.code}</div>
      <h3>{course.name}</h3>

      <div className="course-details">
        <p>Credits: {course.credits}</p>
        <p>
          Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
        </p>
        <p>Seats: {course.enrolled}/{MAX_SEATS}</p>

        {course.enrolled >= MAX_SEATS ? (
          <span className="status-badge status-full">FULL</span>
        ) : (
          <span className="status-badge status-available">
            {MAX_SEATS - course.enrolled} Seats Left
          </span>
        )}
      </div>

      <button
        className="registration-btn"
        onClick={() => onTake(course.code)}
        disabled={course.enrolled >= MAX_SEATS}
        style={{ marginTop: "18px" }}
      >
        Take Course
      </button>
    </div>
  );
}

function RegisteredList({
  courses,
  onDrop,
}: {
  courses: Course[];
  onDrop: (code: string) => void;
}) {
  const totalCredits = courses.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  return (
    <section className="registered-card">
      <h2>My Registered Courses</h2>

      {courses.length === 0 ? (
        <div className="empty-state">
          No courses registered yet.
        </div>
      ) : (
        courses.map((course) => (
          <div className="registered-item" key={course.code}>
            <div>
              <strong>{course.code}</strong>
              <p>{course.name} ({course.credits} credits)</p>
            </div>

            <button
              className="drop-btn"
              onClick={() => onDrop(course.code)}
            >
              Drop
            </button>
          </div>
        ))
      )}

      <div className="total-credits">
        Total Credits: {totalCredits} / {MAX_CREDITS}
      </div>
    </section>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce(
    (sum, course) => sum + course.credits,
    0
  );

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);

    if (!course) return;

    if (registered.some((c) => c.code === code)) {
      setMessage({
        text: `You have already taken ${course.code}.`,
        type: "error",
      });
      return;
    }

    const missingPrerequisite = course.prereq.find(
      (p) => !student.completed.includes(p)
    );

    if (missingPrerequisite) {
      setMessage({
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrerequisite}.`,
        type: "error",
      });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
        type: "error",
      });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    setRegistered((prev) => [...prev, course]);

    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled + 1 }
          : c
      )
    );

    setMessage({
      text: `${course.code} registered successfully.`,
      type: "success",
    });
  }

  function handleDrop(code: string) {
    const course = registered.find((c) => c.code === code);

    if (!course) return;

    setRegistered((prev) =>
      prev.filter((c) => c.code !== code)
    );

    setCourses((prev) =>
      prev.map((c) =>
        c.code === code
          ? { ...c, enrolled: c.enrolled - 1 }
          : c
      )
    );

    setMessage({
      text: `${course.code} dropped successfully.`,
      type: "success",
    });
  }

  return (
    <div className="registration-container">
      <section className="registration-header">
        <h1>Course Registration</h1>
        <p>
          Select your desired courses and complete your registration.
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
      </section>

      <section className="registration-stats">
        <div className="registration-stat">
          <h3>Registered Courses</h3>
          <strong>{registered.length}</strong>
        </div>

        <div className="registration-stat">
          <h3>Current Credits</h3>
          <strong>{totalCredits}</strong>
        </div>

        <div className="registration-stat">
          <h3>Credit Limit</h3>
          <strong>{MAX_CREDITS}</strong>
        </div>
      </section>

      {message && (
        <div
          className={`registration-message ${
            message.type === "success"
              ? "message-success"
              : "message-error"
          }`}
        >
          {message.text}
        </div>
      )}

      <section>
        <div className="registration-header">
          <h1>Available Courses</h1>
          <p>Choose a course using the Take Course button.</p>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <CourseRow
              key={course.code}
              course={course}
              onTake={handleTake}
            />
          ))}
        </div>
      </section>

      <RegisteredList
        courses={registered}
        onDrop={handleDrop}
      />
    </div>
  );
}
