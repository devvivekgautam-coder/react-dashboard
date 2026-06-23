import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const registerUser = createAsyncThunk("auth/registerUser",
    async (userData, thunkAPI) => {
        try {
            const res = await api.post("/auth/register", userData);

            return res.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.res?.data || error.message
            );
        }
    }
);