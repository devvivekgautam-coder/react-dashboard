import React, { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { forgotPassword, resetPassword } from "../features/auth/authThunk";

const ForgotPassword = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        email: "",
        otp: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSendOTP = async () => {

        let error = {};

        if (!formData.email.trim()) {
            error.email = "Email is required";
        }

        if (Object.keys(error).length > 0) {
            setErrors(error);
            return;
        }

        const result = await dispatch(
            forgotPassword(formData.email)
        );

        if (forgotPassword.fulfilled.match(result)) {

            alert("OTP Sent Successfully");

            console.log("OTP :", result.payload.otp);

            setStep(2);

        } else {

            alert(
                result.payload?.message ||
                "Unable to send OTP"
            );
        }
    };

    const handleResetPassword = async (e) => {

        e.preventDefault();

        let error = {};

        if (!formData.otp.trim()) {
            error.otp = "OTP is required";
        }

        if (!formData.newPassword.trim()) {
            error.newPassword = "New Password is required";
        }

        if (!formData.confirmPassword.trim()) {
            error.confirmPassword = "Confirm Password is required";
        }

        if (formData.newPassword !== formData.confirmPassword) {
            error.confirmPassword = "Passwords do not match";
        }

        if (Object.keys(error).length > 0) {
            setErrors(error);
            return;
        }

        const payload = {
            email: formData.email,
            otp: formData.otp,
            newPassword: formData.newPassword,
        };

        const result = await dispatch(
            resetPassword(payload)
        );

        if (resetPassword.fulfilled.match(result)) {

            alert("Password Updated Successfully");

            navigate("/login");

        } else {

            alert(
                result.payload?.message ||
                "Password Reset Failed"
            );
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }} >

            <Card className="shadow p-4" style={{ width: "450px" }}>

                <h2 className="text-center mb-4">
                    Forgot Password
                </h2>

                <Form onSubmit={handleResetPassword}>
                    <Form.Group className="mb-3">

                        <Form.Label>Email</Form.Label>

                        <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter Email" disabled={step === 2} />

                        {errors.email && (
                            <p className="text-danger">
                                {errors.email}
                            </p>
                        )}

                    </Form.Group>

                    {
                        step === 1 ?

                            <div className="text-center">
                                <Button onClick={handleSendOTP}>
                                    Send OTP
                                </Button>
                            </div>
                            :
                            <>

                                <Form.Group className="mb-3">
                                    <Form.Label>
                                        OTP
                                    </Form.Label>

                                    <Form.Control type="text" name="otp" value={formData.otp} onChange={handleChange} placeholder="Enter OTP" />

                                    {errors.otp && (
                                        <p className="text-danger">
                                            {errors.otp}
                                        </p>
                                    )}

                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>
                                        New Password
                                    </Form.Label>

                                    <Form.Control type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} placeholder="Enter New Password" />

                                    {errors.newPassword && (
                                        <p className="text-danger">
                                            {errors.newPassword}
                                        </p>
                                    )}

                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>
                                        Confirm Password
                                    </Form.Label>

                                    <Form.Control type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm Password" />

                                    {errors.confirmPassword && (
                                        <p className="text-danger">
                                            {errors.confirmPassword}
                                        </p>
                                    )}

                                </Form.Group>

                                <div className="text-center">
                                    <Button type="submit">
                                        Reset Password
                                    </Button>
                                </div>
                            </>
                    }
                </Form>
            </Card>
        </Container>
    );
};

export default ForgotPassword;