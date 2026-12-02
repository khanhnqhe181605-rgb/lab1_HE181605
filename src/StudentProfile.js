import React from "react";
import studentProfile from "./data/student";

function StudentProfile() {
    return (
        <div className="profile-card">
            <div className="profile-content">
                <img
                    src={studentProfile.avatar}
                    alt="Student Avatar"
                    className="avatar"
                />

                <h2>{studentProfile.fullName}</h2>

                <span
                    className={
                        studentProfile.isOnline
                            ? "status online"
                            : "status offline"
                    }
                >
                    {studentProfile.isOnline ? "● Online" : "● Offline"}
                </span>

                <div className="student-info">
                    <p>
                        <strong>Student ID:</strong>{" "}
                        {studentProfile.studentId}
                    </p>

                    <p>
                        <strong>Class:</strong>{" "}
                        {studentProfile.className}
                    </p>

                    <p>
                        <strong>Subject:</strong>{" "}
                        {studentProfile.subject}
                    </p>
                </div>

                <div className="hobbies">
                    <h3>My Hobbies</h3>

                    <div className="hobby-list">
                        {studentProfile.hobbies.map((hobby, index) => (
                            <span className="hobby" key={index}>
                                {hobby}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentProfile;