import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { assignmentAPI, packageAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { theme } from '../../styles/theme';

/**
 * Assign Package Screen
 * Allows agents to create users and assign packages
 */
const AssignPackage = ({ navigation }) => {
    const { register } = useAuth();
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [packages, setPackages] = useState([]);

    // Create user form
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Assign package form
    const [selectedUser, setSelectedUser] = useState('');
    const [selectedPackage, setSelectedPackage] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [usersResult, packagesResult] = await Promise.all([
                assignmentAPI.getAllUsers(),
                packageAPI.getAllPackages(),
            ]);

            if (usersResult.success) {
                setUsers(usersResult.data);
            }
            if (packagesResult.success) {
                setPackages(packagesResult.data);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        }
    };

    const handleCreateUser = async () => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill in all user details');
            return;
        }

        setLoading(true);
        try {
            const result = await register(name, email, password, 'user');

            if (result.success) {
                Alert.alert('Success', 'User created successfully!');
                setName('');
                setEmail('');
                setPassword('');
                loadData(); // Reload users list
            } else {
                Alert.alert('Error', result.message || 'Failed to create user');
            }
        } catch (error) {
            Alert.alert('Error', error.message || 'Failed to create user');
        } finally {
            setLoading(false);
        }
    };

    const handleAssignPackage = async () => {
        if (!selectedUser || !selectedPackage) {
            Alert.alert('Error', 'Please select both user and package');
            return;
        }

        setLoading(true);
        try {
            const result = await assignmentAPI.assignPackage(selectedUser, selectedPackage);

            if (result.success) {
                Alert.alert('Success', 'Package assigned successfully!');
                setSelectedUser('');
                setSelectedPackage('');
            } else {
                Alert.alert('Error', result.message || 'Failed to assign package');
            }
        } catch (error) {
            Alert.alert('Error', error.message || 'Failed to assign package');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Create User</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Name"
                    value={name}
                    onChangeText={setName}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                />

                <TextInput
                    style={styles.input}
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={handleCreateUser}
                    disabled={loading}
                >
                    <Text style={styles.buttonText}>Create User</Text>
                </TouchableOpacity>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>Assign Package to User</Text>

                <Text style={styles.label}>Select User</Text>
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={selectedUser}
                        onValueChange={setSelectedUser}
                        style={styles.picker}
                        enabled={true}
                    >
                        <Picker.Item label="Select a user..." value="" />
                        {users.map((user) => (
                            <Picker.Item
                                key={user._id}
                                label={`${user.name} (${user.email})`}
                                value={user._id}
                            />
                        ))}
                    </Picker>
                </View>

                <Text style={styles.label}>Select Package</Text>
                <View style={styles.pickerContainer}>
                    <Picker
                        selectedValue={selectedPackage}
                        onValueChange={setSelectedPackage}
                        style={styles.picker}
                        enabled={true}
                    >
                        <Picker.Item label="Select a package..." value="" />
                        {packages.map((pkg) => (
                            <Picker.Item
                                key={pkg._id}
                                label={pkg.title}
                                value={pkg._id}
                            />
                        ))}
                    </Picker>
                </View>

                <TouchableOpacity
                    style={[styles.button, loading && styles.buttonDisabled]}
                    onPress={handleAssignPackage}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color={theme.colors.white} />
                    ) : (
                        <Text style={styles.buttonText}>Assign Package</Text>
                    )}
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
    sectionTitle: {
        fontSize: theme.fontSize.xl,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
        marginTop: theme.spacing.md,
    },
    input: {
        backgroundColor: theme.colors.white,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        padding: theme.spacing.md,
        fontSize: theme.fontSize.md,
        marginBottom: theme.spacing.md,
    },
    label: {
        fontSize: theme.fontSize.md,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: theme.spacing.sm,
    },
    pickerContainer: {
        backgroundColor: theme.colors.white,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        marginBottom: theme.spacing.md,
    },
    picker: {
        height: 50,
    },
    button: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.sm,
        alignItems: 'center',
        marginTop: theme.spacing.md,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: theme.colors.white,
        fontSize: theme.fontSize.md,
        fontWeight: 'bold',
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.border,
        marginVertical: theme.spacing.xl,
    },
});

export default AssignPackage;
