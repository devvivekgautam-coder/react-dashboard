import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

import { loginUser } from '../features/auth/authThunk';

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [formError, setFormError] = useState({});

    const handleForm = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let errorObj = {};

        if (!formData.email.trim()) {
            errorObj.email = "Email is required";
        }

        if (!formData.password.trim()) {
            errorObj.password = "Password is required";
        }

        if (Object.keys(errorObj).length > 0) {
            setFormError(errorObj);
            return;
        }

        const result = await dispatch(loginUser(formData));

        if (loginUser.fulfilled.match(result)) {

            localStorage.setItem("token", result.payload.token);

            localStorage.setItem(
                "user",
                JSON.stringify({
                    name: result.payload.name,
                    role: result.payload.role,
                })
            );

            alert("Login Successful!");

            if (result.payload.role === "admin") {
                navigate("/admin-dashboard");
            } else {
                navigate("/dashboard");
            }

        } else {
            alert(result.payload?.message || "Login Failed");

        }
    };

    return (
        <Container className="mt-5">

            <h1 className="text-center mb-4">
                Login Form
            </h1>

            <Form onSubmit={handleSubmit}>

                <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>

                    <Form.Control type="email" placeholder="Enter Email" name="email" value={formData.email} onChange={handleForm} />

                    {formError.email && (
                        <p className="text-danger">
                            {formError.email}
                        </p>
                    )}
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>

                    <Form.Control type="password" placeholder="Enter Password" name="password" value={formData.password} onChange={handleForm} />

                    {formError.password && (
                        <p className="text-danger">
                            {formError.password}
                        </p>
                    )}
                </Form.Group>

                <div className="text-center">
                    <Button type="submit" className="bg-success fs-5">
                        Login
                    </Button>

                    <p className="text-end mt-2">
                        <Link to="/forgot-password">
                            Forgot Password?
                        </Link>
                    </p>
                </div>

            </Form>

        </Container>
    );
};

export default Login;