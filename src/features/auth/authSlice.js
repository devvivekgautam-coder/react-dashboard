import { createSlice } from "@reduxjs/toolkit";
import { registerUser, loginUser, changePassword } from "./authThunk";
import { useNavigate } from "react-router-dom";

const initialState = { loading: false, user: null, token: null, error: null };

const authSlice = createSlice({ name: "auth", initialState,

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
        },
    },

    extraReducers: (builder) => {

        builder

            // Register
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
            })

            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
            })

            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            .addCase(loginUser.pending, (state) => {
                state.loading = true;
            })

            .addCase(loginUser.fulfilled, (state, action) => {

                state.loading = false;
                state.user = {
                    name: action.payload.name,
                    role: action.payload.role,
                };

                state.token = action.payload.token;
            })

            .addCase(loginUser.rejected, (state, action) => {

                state.loading = false;
                state.error = action.payload;

            })

            .addCase(changePassword.fulfilled, (state) => {
                state.loading = false;
            })

            .addCase(changePassword.pending, (state) => {
                state.loading = true;
            })

            .addCase(changePassword.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;