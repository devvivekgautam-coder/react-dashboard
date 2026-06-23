import React, { useState } from 'react'
import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useDispatch } from "react-redux";
import { registerUser } from "../features/auth/authThunk";
import { validation } from '../utils/helper';

const Register = () => {
    
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        role: '',
        email: '',
        pass: '',
        cpass: ''
    });

    const [formError, setFormError] = useState(null);


    const handelForm = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handelSubmit = (e) => {
        e.preventDefault();

        let errorObj = validation(formData);

        if (Object.keys(errorObj).length > 0) {
            console.log("Object has keys!");
            setFormError(errorObj);
            return;
        } else {
            console.log("Error Object is empty.");
            console.log(formData);
        }

        setFormData({
            fname: '',
            lname: '',
            role: '',
            email: '',
            pass: '',
            cpass: ''
        })

        dispatch(registerUser(formData));
    }


    return (
        <Container>

            <h1 className='text-center my-3'>
                Register Form
            </h1>

            <Form onSubmit={handelSubmit}>
                <Row>
                    <Col md={6}>
                        <Form.Group className='mb-3 fs-5'>
                            <Form.Label>First Name</Form.Label>

                            <Form.Control type='text' placeholder='First Name' name='fname' value={formData.fname} onChange={handelForm} />
                            {formError && formError.fname ? <p className="text-danger">{formError.fname}</p> : ""}
                        </Form.Group>

                        <Form.Group className='mb-3 fs-5'>
                            <Form.Label>Last Name</Form.Label>

                            <Form.Control type='text' placeholder='Last Name' name='lname' value={formData.lname} onChange={handelForm} />
                            {formError && formError.lname ? <p className="text-danger">{formError.lname}</p> : ""}
                        </Form.Group>

                        <Form.Group className='mb-3 fs-5'>
                            <Form.Label>Role</Form.Label>

                            <Form.Control type='text' placeholder='Role' name='role' value={formData.role} onChange={handelForm} />
                            {formError && formError.role ? <p className="text-danger">{formError.role}</p> : ""}
                        </Form.Group>
                    </Col>

                    <Col md={6}>
                        <Form.Group className='mb-3 fs-5'>
                            <Form.Label>E-mail</Form.Label>

                            <Form.Control type='email' placeholder='Email' name='email' value={formData.email} onChange={handelForm} />
                            {formError && formError.email ? <p className="text-danger">{formError.email}</p> : ""}

                        </Form.Group>

                        <Form.Group className='mb-3 fs-5'>
                            <Form.Label>Password</Form.Label>

                            <Form.Control type='password' placeholder='Password' name='pass' value={formData.pass} onChange={handelForm} />
                            {formError && formError.pass ? <p className="text-danger">{formError.pass}</p> : ""}

                        </Form.Group>

                        <Form.Group className='mb-3 fs-5'>
                            <Form.Label>Confirm Password</Form.Label>

                            <Form.Control type='password' placeholder='Confirm Password' name='cpass' value={formData.cpass} onChange={handelForm} />
                            {formError && formError.cpass ? <p className="text-danger">{formError.cpass}</p> : ""}
                        </Form.Group>
                    </Col>
                </Row>

                <div className="text-center w-100">
                    <Button type='submit' className='bg-success fs-4'>
                        Submit
                    </Button>
                </div>
            </Form>
        </Container>
    )
}

export default Register;