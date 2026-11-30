
import React, { useState } from "react";

function Myforms() {

    const [student, setStudent] = useState({
        name: "",
        password: "",
        email: "",
        gender: "",
        course: "",
        skills: []
    });

    function handleChange(e) {

        const { name, value, type, checked } = e.target;

        if (type === "checkbox") {

            if (checked) {
                setStudent({
                    ...student,
                    skills: [...student.skills, value]
                });
            }
            else {
                setStudent({
                    ...student,
                    skills: student.skills.filter(
                        skill => skill !== value
                    )
                });
            }

        }
        else {

            setStudent({
                ...student,
                [name]: value
            });

        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        console.log(student);

        alert("Registration Successful!");
    }

    return (

        <div>

            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>

                {/* Text */}

                <label>Name:</label>
                <input
                    type="text"
                    name="name"
                    value={student.name}
                    onChange={handleChange}
                    placeholder="Enter Name"
                />

                <br /><br />

                {/* Password */}

                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={student.password}
                    onChange={handleChange}
                    placeholder="Enter Password"
                />

                <br /><br />

                {/* Email */}

                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={student.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                />

                <br /><br />

                {/* Radio Buttons */}

                <label>Gender:</label>

                <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={student.gender === "Male"}
                    onChange={handleChange}
                /> Male

                <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={student.gender === "Female"}
                    onChange={handleChange}
                /> Female

                <br /><br />

                {/* Checkboxes */}

                <label>Skills:</label>

                <input
                    type="checkbox"
                    name="skills"
                    value="HTML"
                    checked={student.skills.includes("HTML")}
                    onChange={handleChange}
                /> HTML

                <input
                    type="checkbox"
                    name="skills"
                    value="CSS"
                    checked={student.skills.includes("CSS")}
                    onChange={handleChange}
                /> CSS

                <input
                    type="checkbox"
                    name="skills"
                    value="JavaScript"
                    checked={student.skills.includes("JavaScript")}
                    onChange={handleChange}
                /> JavaScript

                <br /><br />

                {/* Dropdown */}

                <label>Course:</label>

                <select
                    name="course"
                    value={student.course}
                    onChange={handleChange}
                >

                    <option value="">Select Course</option>
                    <option value="React">React</option>
                    <option value="Angular">Angular</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>

                </select>

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

            <hr />

            <h3>Student Details</h3>

            <p>Name: {student.name}</p>
            <p>Email: {student.email}</p>
            <p>Gender: {student.gender}</p>
            <p>Skills: {student.skills.join(", ")}</p>
            <p>Course: {student.course}</p>

        </div>
    );
}

export default Myforms;
