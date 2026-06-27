import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../features/auth/authThunk";

const ChangePassword = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        oldPassword: "",
        newPassword: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        const result = await dispatch(
            changePassword({
                token,
                oldPassword: formData.oldPassword,
                newPassword: formData.newPassword,
            })
        );

        if (changePassword.fulfilled.match(result)) {

            alert("Password Updated Successfully");

            setFormData({ oldPassword: "", newPassword: "" });

            navigate("/dashboard");

        } else {
            alert(result.payload?.message || "Password Change Failed");
        }
    };

    return (
        <Container className="mt-5">

            <h2>Change Password</h2>

            <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                    <Form.Label>Old Password</Form.Label>

                    <Form.Control type="password" name="oldPassword" value={formData.oldPassword} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>New Password</Form.Label>

                    <Form.Control type="password" name="newPassword" value={formData.newPassword} onChange={handleChange} />
                </Form.Group>

                <Button type="submit">
                    Update Password
                </Button>

            </Form>

        </Container>
    );
};

export default ChangePassword;