import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (userData, thunkAPI) => {
        try {
            const res = await api.post("/auth/register", userData);
            return res.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const loginUser = createAsyncThunk("auth/loginUser",
    async (userData, thunkAPI) => {
        try {
            const res = await api.post("/auth/login", userData);

            console.log("Login Response:", res.data);

            return res.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const changePassword = createAsyncThunk(
    "auth/changePassword",
    async ({ token, oldPassword, newPassword }, thunkAPI) => {
        try {
            const res = await api.put(
                "/auth/change-password",
                {
                    oldPassword,
                    newPassword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            return res.data;

        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data || error.message
            );
        }
    }
);

export const forgotPassword = createAsyncThunk(
    "auth/forgotPassword",

    async (email, thunkAPI) => {

        try {

            const res = await api.post(
                "/auth/forgot-password",
                { email }
            );

            return res.data;

        } catch (error) {

            return thunkAPI.rejectWithValue(
                error.response?.data || error.message
            );
        }

    }
);

export const resetPassword = createAsyncThunk(
    "auth/resetPassword",

    async (data, thunkAPI) => {

        try {

            const res = await api.post("/auth/reset-password", data);

            return res.data;

        } catch (error) {

            return thunkAPI.rejectWithValue(
                error.response?.data || error.message
            );
        }

    }
);