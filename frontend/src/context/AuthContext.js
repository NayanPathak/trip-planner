import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../services/api';

/**
 * Authentication Context
 * Manages user authentication state across the app
 */

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load user from storage on app start
    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const userData = await AsyncStorage.getItem('userData');
            const token = await AsyncStorage.getItem('userToken');

            if (userData && token) {
                setUser(JSON.parse(userData));
            }
        } catch (error) {
            console.error('Error loading user:', error);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        try {
            const response = await authAPI.login(email, password);

            if (response.success) {
                const { token, ...userData } = response.data;

                // Save to AsyncStorage
                await AsyncStorage.setItem('userToken', token);
                await AsyncStorage.setItem('userData', JSON.stringify(userData));

                // Update state
                setUser(userData);

                return { success: true };
            } else {
                return { success: false, message: response.message };
            }
        } catch (error) {
            return {
                success: false,
                message: error.message || 'Login failed. Please try again.'
            };
        }
    };

    const register = async (name, email, password, role = 'user') => {
        try {
            const response = await authAPI.register(name, email, password, role);

            if (response.success) {
                const { token, ...userData } = response.data;

                // Save to AsyncStorage
                await AsyncStorage.setItem('userToken', token);
                await AsyncStorage.setItem('userData', JSON.stringify(userData));

                // Update state
                setUser(userData);

                return { success: true };
            } else {
                return { success: false, message: response.message };
            }
        } catch (error) {
            return {
                success: false,
                message: error.message || 'Registration failed. Please try again.'
            };
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.removeItem('userToken');
            await AsyncStorage.removeItem('userData');
            setUser(null);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAgent: user?.role === 'agent',
        isUser: user?.role === 'user',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
