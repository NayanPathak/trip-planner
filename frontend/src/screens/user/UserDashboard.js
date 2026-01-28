import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    TouchableOpacity,
} from 'react-native';
import { packageAPI } from '../../services/api';
import PackageCard from '../../components/PackageCard';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../styles/theme';

/**
 * User Dashboard
 * Displays packages assigned to the user
 */
const UserDashboard = ({ navigation }) => {
    const { user, logout } = useAuth();
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPackages();
    }, []);

    const loadPackages = async () => {
        try {
            const result = await packageAPI.getAllPackages();
            if (result.success) {
                setPackages(result.data);
            }
        } catch (error) {
            console.error('Error loading packages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePackagePress = (pkg) => {
        navigation.navigate('DayCards', { package: pkg });
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.welcome}>Welcome, {user?.name}!</Text>
                    <Text style={styles.subtitle}>Your Assigned Packages</Text>
                </View>

                {packages.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No packages assigned yet</Text>
                    </View>
                ) : (
                    packages.map((pkg) => (
                        <PackageCard
                            key={pkg._id}
                            package={pkg}
                            onPress={() => handlePackagePress(pkg)}
                        />
                    ))
                )}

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
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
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
    subtitle: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textLight,
    },
    emptyContainer: {
        padding: theme.spacing.xl,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: theme.fontSize.md,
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

export default UserDashboard;
