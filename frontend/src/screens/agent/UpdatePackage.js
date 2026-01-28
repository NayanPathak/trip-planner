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
import { packageAPI } from '../../services/api';
import { theme } from '../../styles/theme';

/**
 * Update Package Screen
 * Allows agents to edit existing packages
 */
const UpdatePackage = ({ route, navigation }) => {
    const { package: pkg } = route.params;
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState(pkg.title);
    const [cities, setCities] = useState(pkg.cities.join(', '));
    const [totalDays, setTotalDays] = useState(pkg.totalDays.toString());
    const [itinerary, setItinerary] = useState(pkg.itinerary || []);

    const updateHotel = (index, field, value) => {
        const updated = [...itinerary];
        updated[index].hotel = { ...updated[index].hotel, [field]: value };
        setItinerary(updated);
    };

    const updateTaxi = (index, field, value) => {
        const updated = [...itinerary];
        updated[index].taxi = { ...updated[index].taxi, [field]: value };
        setItinerary(updated);
    };

    const updatePlace = (dayIndex, placeIndex, field, value) => {
        const updated = [...itinerary];
        updated[dayIndex].placesToVisit[placeIndex] = {
            ...updated[dayIndex].placesToVisit[placeIndex],
            [field]: value,
        };
        setItinerary(updated);
    };

    const addPlace = (dayIndex) => {
        const updated = [...itinerary];
        updated[dayIndex].placesToVisit.push({ name: '', description: '', visitTime: '' });
        setItinerary(updated);
    };

    const updateImage = (dayIndex, imageIndex, value) => {
        const updated = [...itinerary];
        updated[dayIndex].images[imageIndex] = value;
        setItinerary(updated);
    };

    const addImage = (dayIndex) => {
        const updated = [...itinerary];
        updated[dayIndex].images.push('');
        setItinerary(updated);
    };

    const handleSubmit = async () => {
        if (!title || !cities || !totalDays) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        setLoading(true);
        try {
            const packageData = {
                title,
                cities: cities.split(',').map((c) => c.trim()),
                totalDays: parseInt(totalDays),
                itinerary,
            };

            const result = await packageAPI.updatePackage(pkg._id, packageData);

            if (result.success) {
                Alert.alert('Success', 'Package updated successfully!', [
                    { text: 'OK', onPress: () => navigation.goBack() },
                ]);
            } else {
                Alert.alert('Error', result.message || 'Failed to update package');
            }
        } catch (error) {
            Alert.alert('Error', error.message || 'Failed to update package');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Package Details</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Package Title"
                    value={title}
                    onChangeText={setTitle}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Cities (comma separated)"
                    value={cities}
                    onChangeText={setCities}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Total Days"
                    value={totalDays}
                    onChangeText={setTotalDays}
                    keyboardType="numeric"
                />

                <Text style={styles.sectionTitle}>Itinerary</Text>

                {itinerary.map((day, dayIndex) => (
                    <View key={dayIndex} style={styles.dayContainer}>
                        <Text style={styles.dayTitle}>Day {day.dayNumber}</Text>

                        <Text style={styles.subTitle}>Hotel Details</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Hotel Name"
                            value={day.hotel?.name || ''}
                            onChangeText={(value) => updateHotel(dayIndex, 'name', value)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Hotel Address"
                            value={day.hotel?.address || ''}
                            onChangeText={(value) => updateHotel(dayIndex, 'address', value)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Check-in Time"
                            value={day.hotel?.checkInTime || ''}
                            onChangeText={(value) => updateHotel(dayIndex, 'checkInTime', value)}
                        />

                        <Text style={styles.subTitle}>Taxi Details</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Pickup Location"
                            value={day.taxi?.pickupLocation || ''}
                            onChangeText={(value) => updateTaxi(dayIndex, 'pickupLocation', value)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Pickup Time"
                            value={day.taxi?.pickupTime || ''}
                            onChangeText={(value) => updateTaxi(dayIndex, 'pickupTime', value)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Vehicle Type"
                            value={day.taxi?.vehicleType || ''}
                            onChangeText={(value) => updateTaxi(dayIndex, 'vehicleType', value)}
                        />

                        <Text style={styles.subTitle}>Places to Visit</Text>
                        {day.placesToVisit?.map((place, placeIndex) => (
                            <View key={placeIndex} style={styles.placeContainer}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Place Name"
                                    value={place.name || ''}
                                    onChangeText={(value) => updatePlace(dayIndex, placeIndex, 'name', value)}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Description"
                                    value={place.description || ''}
                                    onChangeText={(value) => updatePlace(dayIndex, placeIndex, 'description', value)}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Visit Time"
                                    value={place.visitTime || ''}
                                    onChangeText={(value) => updatePlace(dayIndex, placeIndex, 'visitTime', value)}
                                />
                            </View>
                        ))}
                        <TouchableOpacity style={styles.addButton} onPress={() => addPlace(dayIndex)}>
                            <Text style={styles.addButtonText}>+ Add Place</Text>
                        </TouchableOpacity>

                        <Text style={styles.subTitle}>Images (URLs)</Text>
                        {day.images?.map((image, imageIndex) => (
                            <TextInput
                                key={imageIndex}
                                style={styles.input}
                                placeholder="Image URL"
                                value={image || ''}
                                onChangeText={(value) => updateImage(dayIndex, imageIndex, value)}
                            />
                        ))}
                        <TouchableOpacity style={styles.addButton} onPress={() => addImage(dayIndex)}>
                            <Text style={styles.addButtonText}>+ Add Image</Text>
                        </TouchableOpacity>
                    </View>
                ))}

                <TouchableOpacity
                    style={[styles.submitButton, loading && styles.buttonDisabled]}
                    onPress={handleSubmit}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color={theme.colors.white} />
                    ) : (
                        <Text style={styles.submitButtonText}>Update Package</Text>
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
    dayContainer: {
        backgroundColor: theme.colors.cardBackground,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.md,
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.primary,
    },
    dayTitle: {
        fontSize: theme.fontSize.lg,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: theme.spacing.md,
    },
    subTitle: {
        fontSize: theme.fontSize.md,
        fontWeight: '600',
        color: theme.colors.text,
        marginTop: theme.spacing.md,
        marginBottom: theme.spacing.sm,
    },
    input: {
        backgroundColor: theme.colors.white,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: theme.borderRadius.sm,
        padding: theme.spacing.sm,
        fontSize: theme.fontSize.sm,
        marginBottom: theme.spacing.sm,
    },
    placeContainer: {
        marginBottom: theme.spacing.sm,
    },
    addButton: {
        backgroundColor: theme.colors.white,
        padding: theme.spacing.sm,
        borderRadius: theme.borderRadius.sm,
        alignItems: 'center',
        marginTop: theme.spacing.xs,
        borderWidth: 1,
        borderColor: theme.colors.primary,
    },
    addButtonText: {
        color: theme.colors.primary,
        fontSize: theme.fontSize.sm,
        fontWeight: '600',
    },
    submitButton: {
        backgroundColor: theme.colors.success,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.sm,
        alignItems: 'center',
        marginTop: theme.spacing.lg,
        marginBottom: theme.spacing.xl,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    submitButtonText: {
        color: theme.colors.white,
        fontSize: theme.fontSize.md,
        fontWeight: 'bold',
    },
});

export default UpdatePackage;
