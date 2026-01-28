import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { theme } from '../../styles/theme';

/**
 * Day Detail Screen
 * Displays complete itinerary details for a specific day
 */
const DayDetailScreen = ({ route }) => {
    const { day } = route.params;

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.dayHeader}>
                    <Text style={styles.dayTitle}>Day {day.dayNumber}</Text>
                </View>

                {/* Hotel Details */}
                {day.hotel && (day.hotel.name || day.hotel.address || day.hotel.checkInTime) && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🏨 Hotel Details</Text>
                        <View style={styles.card}>
                            {day.hotel.name && (
                                <View style={styles.detailRow}>
                                    <Text style={styles.label}>Name:</Text>
                                    <Text style={styles.value}>{day.hotel.name}</Text>
                                </View>
                            )}
                            {day.hotel.address && (
                                <View style={styles.detailRow}>
                                    <Text style={styles.label}>Address:</Text>
                                    <Text style={styles.value}>{day.hotel.address}</Text>
                                </View>
                            )}
                            {day.hotel.checkInTime && (
                                <View style={styles.detailRow}>
                                    <Text style={styles.label}>Check-in:</Text>
                                    <Text style={styles.value}>{day.hotel.checkInTime}</Text>
                                </View>
                            )}
                        </View>
                    </View>
                )}

                {/* Taxi Details */}
                {day.taxi && (day.taxi.pickupLocation || day.taxi.pickupTime || day.taxi.vehicleType) && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🚗 Taxi Details</Text>
                        <View style={styles.card}>
                            {day.taxi.pickupLocation && (
                                <View style={styles.detailRow}>
                                    <Text style={styles.label}>Pickup Location:</Text>
                                    <Text style={styles.value}>{day.taxi.pickupLocation}</Text>
                                </View>
                            )}
                            {day.taxi.pickupTime && (
                                <View style={styles.detailRow}>
                                    <Text style={styles.label}>Pickup Time:</Text>
                                    <Text style={styles.value}>{day.taxi.pickupTime}</Text>
                                </View>
                            )}
                            {day.taxi.vehicleType && (
                                <View style={styles.detailRow}>
                                    <Text style={styles.label}>Vehicle Type:</Text>
                                    <Text style={styles.value}>{day.taxi.vehicleType}</Text>
                                </View>
                            )}
                        </View>
                    </View>
                )}

                {/* Places to Visit */}
                {day.placesToVisit && day.placesToVisit.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📍 Places to Visit</Text>
                        {day.placesToVisit.map((place, index) => (
                            <View key={index} style={styles.card}>
                                {place.name && (
                                    <Text style={styles.placeName}>{place.name}</Text>
                                )}
                                {place.description && (
                                    <Text style={styles.placeDescription}>{place.description}</Text>
                                )}
                                {place.visitTime && (
                                    <Text style={styles.placeTime}>⏰ {place.visitTime}</Text>
                                )}
                            </View>
                        ))}
                    </View>
                )}

                {/* Images */}
                {day.images && day.images.length > 0 && day.images[0] !== '' && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>📸 Images</Text>
                        {day.images.map((imageUrl, index) => (
                            imageUrl && (
                                <Image
                                    key={index}
                                    source={{ uri: imageUrl }}
                                    style={styles.image}
                                    resizeMode="cover"
                                />
                            )
                        ))}
                    </View>
                )}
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
    dayHeader: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.lg,
        alignItems: 'center',
    },
    dayTitle: {
        fontSize: theme.fontSize.xxl,
        fontWeight: 'bold',
        color: theme.colors.white,
    },
    section: {
        marginBottom: theme.spacing.lg,
    },
    sectionTitle: {
        fontSize: theme.fontSize.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.md,
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    detailRow: {
        marginBottom: theme.spacing.sm,
    },
    label: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.xs,
    },
    value: {
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        fontWeight: '500',
    },
    placeName: {
        fontSize: theme.fontSize.lg,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginBottom: theme.spacing.xs,
    },
    placeDescription: {
        fontSize: theme.fontSize.md,
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    placeTime: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textLight,
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: theme.borderRadius.md,
        marginBottom: theme.spacing.md,
    },
});

export default DayDetailScreen;
