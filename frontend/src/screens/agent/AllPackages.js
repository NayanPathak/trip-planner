import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { packageAPI } from '../../services/api';
import PackageCard from '../../components/PackageCard';
import { theme } from '../../styles/theme';

/**
 * All Packages Screen
 * Displays all packages created by the agent with update option
 */
const AllPackages = ({ navigation }) => {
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
            } else {
                Alert.alert('Error', result.message || 'Failed to load packages');
            }
        } catch (error) {
            Alert.alert('Error', error.message || 'Failed to load packages');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = (pkg) => {
        navigation.navigate('UpdatePackage', { package: pkg });
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    if (packages.length === 0) {
        return (
            <View style={styles.centered}>
                <Text style={styles.emptyText}>No packages created yet</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                {packages.map((pkg) => (
                    <PackageCard
                        key={pkg._id}
                        package={pkg}
                        showUpdate={true}
                        onUpdate={handleUpdate}
                    />
                ))}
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
    emptyText: {
        fontSize: theme.fontSize.md,
        color: theme.colors.textLight,
    },
});

export default AllPackages;
