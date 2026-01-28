import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { theme } from '../styles/theme';

// Import screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Agent screens
import AgentDashboard from '../screens/agent/AgentDashboard';
import CreatePackage from '../screens/agent/CreatePackage';
import AllPackages from '../screens/agent/AllPackages';
import UpdatePackage from '../screens/agent/UpdatePackage';
import AssignPackage from '../screens/agent/AssignPackage';

// User screens
import UserDashboard from '../screens/user/UserDashboard';
import DayCardsScreen from '../screens/user/DayCardsScreen';
import DayDetailScreen from '../screens/user/DayDetailScreen';

const Stack = createNativeStackNavigator();

/**
 * App Navigator
 * Handles role-based navigation for agents and users
 */
const AppNavigator = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return null; // You can add a loading screen here
    }

    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: theme.colors.primary,
                    },
                    headerTintColor: theme.colors.white,
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                {!user ? (
                    // Auth Stack
                    <>
                        <Stack.Screen
                            name="Login"
                            component={LoginScreen}
                            options={{ headerShown: false }}
                        />
                        <Stack.Screen
                            name="Register"
                            component={RegisterScreen}
                            options={{ headerShown: false }}
                        />
                    </>
                ) : user.role === 'agent' ? (
                    // Agent Stack
                    <>
                        <Stack.Screen
                            name="AgentDashboard"
                            component={AgentDashboard}
                            options={{ title: 'Agent Dashboard' }}
                        />
                        <Stack.Screen
                            name="CreatePackage"
                            component={CreatePackage}
                            options={{ title: 'Create Package' }}
                        />
                        <Stack.Screen
                            name="AllPackages"
                            component={AllPackages}
                            options={{ title: 'All Packages' }}
                        />
                        <Stack.Screen
                            name="UpdatePackage"
                            component={UpdatePackage}
                            options={{ title: 'Update Package' }}
                        />
                        <Stack.Screen
                            name="AssignPackage"
                            component={AssignPackage}
                            options={{ title: 'Assign Package' }}
                        />
                    </>
                ) : (
                    // User Stack
                    <>
                        <Stack.Screen
                            name="UserDashboard"
                            component={UserDashboard}
                            options={{ title: 'My Packages' }}
                        />
                        <Stack.Screen
                            name="DayCards"
                            component={DayCardsScreen}
                            options={{ title: 'Itinerary' }}
                        />
                        <Stack.Screen
                            name="DayDetail"
                            component={DayDetailScreen}
                            options={{ title: 'Day Details' }}
                        />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
