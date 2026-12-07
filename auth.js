// NICHE APPS - Firebase Authentication

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { auth } from "./firebase.js";

// User Registration
async function registerUser(email, password) {
    try {
        const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        return {
            success: true,
            user: result.user
        };

    } catch (error) {
        return {
            success: false,
            message: error.message
        };
    }
}

// User Login
async function loginUser(email, password) {
    try {
        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        return {
            success: true,
            user: result.user
        };

    } catch (error) {
        return {
            success: false,
            message: error.message
        };
    }
}

// User Logout
async function logoutUser() {
    try {
        await signOut(auth);
        return { success: true };

    } catch (error) {
        return {
            success: false,
            message: error.message
        };
    }
}

// Check Login Status
function checkLoginStatus(callback) {
    return onAuthStateChanged(auth, callback);
}

// Export Functions
export {
    registerUser,
    loginUser,
    logoutUser,
    checkLoginStatus
};
