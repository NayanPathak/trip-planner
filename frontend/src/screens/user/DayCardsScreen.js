import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import DayCard from '../../components/DayCard';
import { theme } from '../../styles/theme';

/**
 * Day Cards Screen
 * Displays day-wise cards for the selected package
 */
const DayCardsScreen = ({ route, navigation }) => {
    const { package: pkg } = route.params;

    const handleDayPress = (day) => {
        navigation.navigate('DayDetail', { day });
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{pkg.title}</Text>
                    <Text style={styles.subtitle}>
                        {pkg.cities?.join(', ')} • {pkg.totalDays} Days
                    </Text>
                </View>

                {pkg.itinerary && pkg.itinerary.length > 0 ? (
                    pkg.itinerary.map((day, index) => (
                        <DayCard
                            key={index}
                            dayNumber={day.dayNumber}
                            onPress={() => handleDayPress(day)}
                        />
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No itinerary available</Text>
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
    header: {
        marginBottom: theme.spacing.xl,
    },
    title: {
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
});

export default DayCardsScreen;
