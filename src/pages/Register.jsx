
import React, { useState } from "react";
import axios from "axios";
import "../styles/register.css";
import { Link } from "react-router-dom";

const Register = () => {

    const [userData, setUserData] = useState({
        UserName: "",
        FirstName: "",
        LastName: "",
        Email: "",
        PhoneNumber: "",
        Gender: "",
        Password: "",
        ConfirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    // Store input values
    const handleChange = (e) => {
        const { name, value } = e.target;

        setUserData({
            ...userData,
            [name]: value
        });

        // Clear error while typing
        setErrors({
            ...errors,
            [name]: ""
        });

        setSuccess("");
    };

    // Validate form fields
    const validateForm = () => {
        let newErrors = {};

        // Username
        if (!userData.UserName.trim()) {
            newErrors.UserName = "Username is required";
        } else if (userData.UserName.trim().length < 3) {
            newErrors.UserName = "Username must contain at least 3 characters";
        }

        // First Name
        if (!userData.FirstName.trim()) {
            newErrors.FirstName = "First name is required";
        } else if (!/^[A-Za-z ]+$/.test(userData.FirstName.trim())) {
            newErrors.FirstName = "Enter a valid first name";
        }

        // Last Name
        if (!userData.LastName.trim()) {
            newErrors.LastName = "Last name is required";
        } else if (!/^[A-Za-z ]+$/.test(userData.LastName.trim())) {
            newErrors.LastName = "Enter a valid last name";
        }

        // Email
        if (!userData.Email.trim()) {
            newErrors.Email = "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.Email.trim())
        ) {
            newErrors.Email = "Enter a valid email address";
        }

        // Phone Number
        if (!userData.PhoneNumber.trim()) {
            newErrors.PhoneNumber = "Phone number is required";
        } else if (!/^[6-9]\d{9}$/.test(userData.PhoneNumber.trim())) {
            newErrors.PhoneNumber = "Enter a valid 10-digit Indian mobile number";
        }

        // Gender
        if (!userData.Gender) {
            newErrors.Gender = "Please select gender";
        }

        // Password
        if (!userData.Password) {
            newErrors.Password = "Password is required";
        } else if (
            !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
                userData.Password
            )
        ) {
            newErrors.Password =
                "Password must be 8 characters with uppercase, lowercase, number and special character";
        }

        // Confirm Password
        if (!userData.ConfirmPassword) {
            newErrors.ConfirmPassword = "Confirm password is required";
        } else if (
            userData.Password !== userData.ConfirmPassword
        ) {
            newErrors.ConfirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccess("");

        // Stop if validation fails
        if (!validateForm()) {
            return;
        }

        try {
            // Get existing users
            const response = await axios.get(
                "https://pfs-60-backend.onrender.com/users"
            );

            const users = response.data;

            // Check duplicate email
            const emailExists = users.some(
                (user) =>
                    user.Email.toLowerCase() ===
                    userData.Email.trim().toLowerCase()
            );

            if (emailExists) {
                setErrors({
                    Email: "Email already registered"
                });
                return;
            }

            // Check duplicate username
            const usernameExists = users.some(
                (user) =>
                    user.UserName.toLowerCase() ===
                    userData.UserName.trim().toLowerCase()
            );

            if (usernameExists) {
                setErrors({
                    UserName: "Username already exists"
                });
                return;
            }

            // Prepare data
            const newUser = {
                ...userData,
                UserName: userData.UserName.trim(),
                FirstName: userData.FirstName.trim(),
                LastName: userData.LastName.trim(),
                Email: userData.Email.trim().toLowerCase(),
                PhoneNumber: userData.PhoneNumber.trim(),
                Role: "user"
            };

            // Send data to JSON Server
            await axios.post(
                "http://localhost:5000/users",
                newUser
            );

            setSuccess("Registration successful!");

            // Reset form
            setUserData({
                UserName: "",
                FirstName: "",
                LastName: "",
                Email: "",
                PhoneNumber: "",
                Gender: "",
                Password: "",
                ConfirmPassword: ""
            });

            setErrors({});

        } catch (error) {
            console.log(error);
            setErrors({
                server: "Unable to register. Please try again."
            });
        }
    };

    return (
        <div className="register-container">

            <form
                className="register-form"
                onSubmit={handleSubmit}
                noValidate
            >

                <h2>Create Account</h2>

                {/* Username */}
                <div className="form-group">
                    <label>Username</label>

                    <input
                        type="text"
                        name="UserName"
                        value={userData.UserName}
                        onChange={handleChange}
                        placeholder="Enter username"
                    />

                    {errors.UserName && (
                        <span className="error">
                            {errors.UserName}
                        </span>
                    )}
                </div>

                {/* First Name */}
                <div className="form-group">
                    <label>First Name</label>

                    <input
                        type="text"
                        name="FirstName"
                        value={userData.FirstName}
                        onChange={handleChange}
                        placeholder="Enter first name"
                    />

                    {errors.FirstName && (
                        <span className="error">
                            {errors.FirstName}
                        </span>
                    )}
                </div>

                {/* Last Name */}
                <div className="form-group">
                    <label>Last Name</label>

                    <input
                        type="text"
                        name="LastName"
                        value={userData.LastName}
                        onChange={handleChange}
                        placeholder="Enter last name"
                    />

                    {errors.LastName && (
                        <span className="error">
                            {errors.LastName}
                        </span>
                    )}
                </div>

                {/* Email */}
                <div className="form-group">
                    <label>Email</label>

                    <input
                        type="email"
                        name="Email"
                        value={userData.Email}
                        onChange={handleChange}
                        placeholder="Enter email"
                    />

                    {errors.Email && (
                        <span className="error">
                            {errors.Email}
                        </span>
                    )}
                </div>

                {/* Phone */}
                <div className="form-group">
                    <label>Phone Number</label>

                    <input
                        type="tel"
                        name="PhoneNumber"
                        value={userData.PhoneNumber}
                        onChange={handleChange}
                        placeholder="Enter 10-digit mobile number"
                        maxLength="10"
                    />

                    {errors.PhoneNumber && (
                        <span className="error">
                            {errors.PhoneNumber}
                        </span>
                    )}
                </div>

                {/* Gender */}
                <div className="form-group">
                    <label>Gender</label>

                    <select
                        name="Gender"
                        value={userData.Gender}
                        onChange={handleChange}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    {errors.Gender && (
                        <span className="error">
                            {errors.Gender}
                        </span>
                    )}
                </div>

                {/* Password */}
                <div className="form-group">
                    <label>Password</label>

                    <input
                        type="password"
                        name="Password"
                        value={userData.Password}
                        onChange={handleChange}
                        placeholder="Enter password"
                    />

                    {errors.Password && (
                        <span className="error">
                            {errors.Password}
                        </span>
                    )}
                </div>

                {/* Confirm Password */}
                <div className="form-group">
                    <label>Confirm Password</label>

                    <input
                        type="password"
                        name="ConfirmPassword"
                        value={userData.ConfirmPassword}
                        onChange={handleChange}
                        placeholder="Confirm password"
                    />

                    {errors.ConfirmPassword && (
                        <span className="error">
                            {errors.ConfirmPassword}
                        </span>
                    )}
                </div>

                {/* Server Error */}
                {errors.server && (
                    <p className="error">
                        {errors.server}
                    </p>
                )}

                {/* Success Message */}
                {success && (
                    <p className="success">
                        {success}
                    </p>
                )}

                <button
                    type="submit"
                    className="register-submit"
                >
                    Register
                </button>

                <p>
                    Already have an account?{" "}
                    <Link to="/login">Login</Link>
                </p>
            </form>

        </div>
    );
};

export default Register;
