import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Dummy Data
const SUBSIDIES = [
    {
        id: '1',
        name: 'PM Kisan Samman Nidhi',
        description: 'Financial support of ₹6,000 per year to landholding farmers.',
        eligibility: 'All landholding farmer families.',
    },
    {
        id: '2',
        name: 'Pradhan Mantri Fasal Bima Yojana',
        description: 'Crop insurance scheme to provide financial support in case of crop failure.',
        eligibility: 'All farmers including sharecroppers and tenant farmers.',
    },
    {
        id: '3',
        name: 'Kisan Credit Card (KCC)',
        description: 'Provides affordable credit to farmers for agricultural needs.',
        eligibility: 'All farmers, individual/joint borrowers.',
    },
    {
        id: '4',
        name: 'National Mission on Agricultural Extension and Technology',
        description: 'Aims to restructure and strengthen agricultural extension to enable delivery of appropriate technology.',
        eligibility: 'State Governments and Farmers.',
    },
];

export default function SubsidyScreen() {
    const renderItem = ({ item }: { item: typeof SUBSIDIES[0] }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <MaterialCommunityIcons name="script-text-outline" size={24} color="#2E7D32" />
                <Text style={styles.schemeName}>{item.name}</Text>
            </View>

            <Text style={styles.label}>Description:</Text>
            <Text style={styles.description}>{item.description}</Text>

            <Text style={styles.label}>Eligibility:</Text>
            <Text style={styles.eligibility}>{item.eligibility}</Text>

            <TouchableOpacity style={styles.applyButton} onPress={() => console.log(`Apply for ${item.name}`)}>
                <Text style={styles.applyButtonText}>Apply Now</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Government Subsidies</Text>
            <FlatList
                data={SUBSIDIES}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F1F8E9', // Very light green background
        paddingTop: 20,
        paddingHorizontal: 15,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1B5E20',
        marginBottom: 20,
        textAlign: 'center',
    },
    listContainer: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        borderLeftWidth: 5,
        borderLeftColor: '#4CAF50',
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    schemeName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginLeft: 10,
        flex: 1, // Allow text to wrap if needed
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        marginTop: 10,
    },
    description: {
        fontSize: 14,
        color: '#333',
        lineHeight: 20,
    },
    eligibility: {
        fontSize: 14,
        color: '#333',
        fontStyle: 'italic',
        marginBottom: 15,
    },
    applyButton: {
        backgroundColor: '#FF9800', // Orange for action button
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    applyButtonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
