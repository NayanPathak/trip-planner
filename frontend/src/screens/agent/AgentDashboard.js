import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../styles/theme';

/**
 * Agent Dashboard
 * Main screen for agents with navigation to all agent features
 */
const AgentDashboard = ({ navigation }) => {
    const { user, logout } = useAuth();

    const menuItems = [
        {
            title: 'Create Package',
            subtitle: 'Create a new travel package',
            icon: '📦',
            onPress: () => navigation.navigate('CreatePackage'),
        },
        {
            title: 'All Packages',
            subtitle: 'View and manage all packages',
            icon: '📋',
            onPress: () => navigation.navigate('AllPackages'),
        },
        {
            title: 'Assign Package',
            subtitle: 'Create users and assign packages',
            icon: '👥',
            onPress: () => navigation.navigate('AssignPackage'),
        },
    ];

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.welcome}>Welcome, {user?.name}!</Text>
                    <Text style={styles.role}>Agent Dashboard</Text>
                </View>

                <View style={styles.menu}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuItem}
                            onPress={item.onPress}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.menuIcon}>{item.icon}</Text>
                            <View style={styles.menuText}>
                                <Text style={styles.menuTitle}>{item.title}</Text>
                                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.lg,
    },
    header: {
        marginBottom: theme.spacing.xl,
    },
    welcome: {
        fontSize: theme.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    role: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textLight,
    },
    menu: {
        marginBottom: theme.spacing.xl,
    },
    menuItem: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.lg,
        marginBottom: theme.spacing.md,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.primary,
    },
    menuIcon: {
        fontSize: 40,
        marginRight: theme.spacing.md,
    },
    menuText: {
        flex: 1,
    },
    menuTitle: {
        fontSize: theme.fontSize.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    menuSubtitle: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textLight,
    },
    logoutButton: {
        backgroundColor: theme.colors.error,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.sm,
        alignItems: 'center',
        marginTop: theme.spacing.lg,
    },
    logoutText: {
        color: theme.colors.white,
        fontSize: theme.fontSize.md,
        fontWeight: 'bold',
    },
});

export default AgentDashboard;
