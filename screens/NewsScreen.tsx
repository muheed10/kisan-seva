import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Dummy Data for Agricultural News
const NEWS_ARTICLES = [
    {
        id: '1',
        title: 'Government Announces New MSP for Wheat and Barley',
        summary: 'The central government has increased the Minimum Support Price (MSP) for rabi crops to ensure better income for farmers.',
        date: 'Feb 18, 2026',
        source: 'AgriNews Daily',
    },
    {
        id: '2',
        title: 'New Organic Farming Techniques Boosting Yield in Punjab',
        summary: 'Farmers in Punjab are adopting eco-friendly organic farming methods, resulting in higher crop yields and better soil health.',
        date: 'Feb 17, 2026',
        source: 'Kisan Times',
    },
    {
        id: '3',
        title: 'Weather Alert: Heavy Rains Expected in Southern States',
        summary: 'IMD predicts heavy rainfall in Kerala and Tamil Nadu over the next 48 hours. Farmers are advised to take necessary precautions.',
        date: 'Feb 16, 2026',
        source: 'Weather Watch',
    },
    {
        id: '4',
        title: 'Subsidy on Solar Pumps Extended/Updated',
        summary: 'The deadline for applying for the solar pump subsidy has been extended. Check eligibility and apply now via the official portal.',
        date: 'Feb 15, 2026',
        source: 'Govt Schemes',
    },
    {
        id: '5',
        title: 'Export Ban on Onions Lifted',
        summary: 'The government has lifted the ban on onion exports, which is expected to stabilize domestic prices and help exporters.',
        date: 'Feb 14, 2026',
        source: 'Market Update',
    },
];

export default function NewsScreen() {
    const renderItem = ({ item }: { item: typeof NEWS_ARTICLES[0] }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.source}>{item.source}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>

            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.summary}>{item.summary}</Text>

            <TouchableOpacity style={styles.readMoreButton} onPress={() => console.log(`Read more about ${item.id}`)}>
                <Text style={styles.readMoreText}>Read More</Text>
                <MaterialCommunityIcons name="arrow-right" size={16} color="#2E7D32" />
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Agriculture News</Text>
            <FlatList
                data={NEWS_ARTICLES}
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
        backgroundColor: '#F5F5F5', // Light Grey Background
        paddingTop: 20,
        paddingHorizontal: 15,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        textAlign: 'center',
    },
    listContainer: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        borderBottomWidth: 3,
        borderBottomColor: '#2E7D32', // Green accent
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    source: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#2E7D32',
        textTransform: 'uppercase',
    },
    date: {
        fontSize: 12,
        color: '#888',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 8,
        lineHeight: 24,
    },
    summary: {
        fontSize: 14,
        color: '#555',
        lineHeight: 20,
        marginBottom: 15,
    },
    readMoreButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
    },
    readMoreText: {
        color: '#2E7D32',
        fontWeight: 'bold',
        fontSize: 14,
        marginRight: 5,
    },
});
