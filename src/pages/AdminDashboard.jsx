import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AdminDashboard = () => {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [password, setPassword] = useState({ oldPassword: "", newPassword: "" });

    const handleChange = (e) => { setPassword({ ...password, [e.target.name]: e.target.value, }) };

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
        }
    }, []);

    const handlePasswordChange = (e) => {
        e.preventDefault();

        if (
            !password.oldPassword.trim() ||
            !password.newPassword.trim()
        ) {
            alert("Please fill all fields");
            return;
        }

        console.log(password);

        alert("Password Updated Successfully!");

        setPassword({
            oldPassword: "",
            newPassword: "",
        });
    };

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        alert("Logout Successfully!");

        navigate("/login");
    };

    return (
        <Container fluid className="vh-100 bg-light">
            <Row className="h-100">
                <Col md={3} lg={2} className="bg-dark text-white p-4 d-flex flex-column shadow-lg">
                    <div className="text-center mb-5">
                        <h2 className="fw-bold text-warning">Admin Profile</h2>
                        <hr className="text-secondary" />
                    </div>

                    <ListGroup variant="flush">
                        <ListGroup.Item action className="bg-dark text-white border-0 rounded mb-2 py-3">
                            🏠 Home
                        </ListGroup.Item>

                        <ListGroup.Item action className="bg-dark text-white border-0 rounded mb-2 py-3">
                            👤 Profile
                        </ListGroup.Item>

                        <ListGroup.Item action className="bg-dark text-white border-0 rounded mb-2 py-3">
                            ➕ Add Student
                        </ListGroup.Item>

                        <ListGroup.Item action className="bg-dark text-white border-0 rounded mb-2 py-3">
                            📖 Course
                        </ListGroup.Item>

                        <ListGroup.Item action className="bg-dark text-white border-0 rounded mb-2 py-3">
                            ⚙️ Settings
                        </ListGroup.Item>
                    </ListGroup>

                    <Link to="/change-password" className="btn btn-outline-warning mt-4">
                        🔒 Change Password
                    </Link>

                    <Button variant="danger" className="mt-auto rounded-pill" onClick={logout}>
                        Logout
                    </Button>
                </Col>

                <Col className="p-4">
                    <Card className="border-0 shadow-lg mb-4" style={{ borderRadius: "20px", background: "linear-gradient(135deg,#4e73df,#224abe)", color: "white" }}>
                        <Card.Body>
                            <h2 className="fw-bold">
                                Welcome Back 👋
                            </h2>

                            <h3>{user?.name}</h3>

                            <p className="mb-0">
                                Role : {user?.role}
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>

    );
};

export default AdminDashboard;