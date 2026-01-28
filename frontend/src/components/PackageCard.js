import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../styles/theme';

/**
 * PackageCard Component
 * Displays package information in a card format
 */
const PackageCard = ({ package: pkg, onPress, showUpdate = false, onUpdate }) => {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.cardContent}>
                <Text style={styles.title}>{pkg.title}</Text>
                <Text style={styles.subtitle}>
                    {pkg.cities?.join(', ')} • {pkg.totalDays} Days
                </Text>

                {showUpdate && (
                    <TouchableOpacity
                        style={styles.updateButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            onUpdate(pkg);
                        }}
                    >
                        <Text style={styles.updateButtonText}>UPDATE</Text>
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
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
        borderLeftWidth: 4,
        borderLeftColor: theme.colors.primary,
    },
    cardContent: {
        flex: 1,
    },
    title: {
        fontSize: theme.fontSize.lg,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginBottom: theme.spacing.xs,
    },
    subtitle: {
        fontSize: theme.fontSize.sm,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.sm,
    },
    updateButton: {
        backgroundColor: theme.colors.primary,
        paddingVertical: theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        borderRadius: theme.borderRadius.sm,
        alignSelf: 'flex-start',
        marginTop: theme.spacing.sm,
    },
    updateButtonText: {
        color: theme.colors.white,
        fontSize: theme.fontSize.sm,
        fontWeight: 'bold',
    },
});

export default PackageCard;
