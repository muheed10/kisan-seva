import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WeatherScreen() {
    // Dummy static data
    const weatherData = {
        location: 'Shimla, Himachal Pradesh',
        temperature: '18°C',
        condition: 'Partly Cloudy',
        humidity: '65%',
        windSpeed: '12 km/h',
        forecast: [
            { day: 'Tue', temp: '19°C', icon: 'weather-sunny' },
            { day: 'Wed', temp: '17°C', icon: 'weather-cloudy' },
            { day: 'Thu', temp: '16°C', icon: 'weather-rainy' },
        ]
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                {/* Location Header */}
                <View style={styles.header}>
                    <MaterialCommunityIcons name="map-marker" size={24} color="#2E7D32" />
                    <Text style={styles.locationText}>{weatherData.location}</Text>
                </View>

                {/* Main Weather Card */}
                <View style={styles.mainCard}>
                    <MaterialCommunityIcons name="weather-partly-cloudy" size={80} color="#FFF" />
                    <Text style={styles.temperature}>{weatherData.temperature}</Text>
                    <Text style={styles.condition}>{weatherData.condition}</Text>
                </View>

                {/* Details Grid */}
                <View style={styles.detailsContainer}>
                    <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="water-percent" size={30} color="#2E7D32" />
                        <Text style={styles.detailLabel}>Humidity</Text>
                        <Text style={styles.detailValue}>{weatherData.humidity}</Text>
                    </View>
                    <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="weather-windy" size={30} color="#2E7D32" />
                        <Text style={styles.detailLabel}>Wind Speed</Text>
                        <Text style={styles.detailValue}>{weatherData.windSpeed}</Text>
                    </View>
                </View>

                {/* 3-Day Forecast */}
                <View style={styles.forecastContainer}>
                    <Text style={styles.sectionTitle}>3-Day Forecast</Text>
                    {weatherData.forecast.map((item, index) => (
                        <View key={index} style={styles.forecastItem}>
                            <Text style={styles.forecastDay}>{item.day}</Text>
                            <MaterialCommunityIcons name={item.icon as any} size={24} color="#555" />
                            <Text style={styles.forecastTemp}>{item.temp}</Text>
                        </View>
                    ))}
                </View>

                {/* Refresh Button */}
                <TouchableOpacity style={styles.refreshButton} onPress={() => console.log('Refresh pressed')}>
                    <MaterialCommunityIcons name="refresh" size={24} color="#FFF" />
                    <Text style={styles.refreshButtonText}>Refresh</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E8F5E9', // Light Green Theme
    },
    scrollContainer: {
        padding: 20,
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    locationText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginLeft: 10,
    },
    mainCard: {
        backgroundColor: '#4CAF50',
        borderRadius: 20,
        padding: 30,
        alignItems: 'center',
        width: '100%',
        marginBottom: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    temperature: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 10,
    },
    condition: {
        fontSize: 24,
        color: '#E8F5E9',
        marginTop: 5,
    },
    detailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 30,
    },
    detailItem: {
        alignItems: 'center',
        backgroundColor: '#FFF',
        padding: 15,
        borderRadius: 15,
        width: '45%',
        elevation: 2,
    },
    detailLabel: {
        fontSize: 16,
        color: '#666',
        marginTop: 5,
    },
    detailValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 5,
    },
    forecastContainer: {
        width: '100%',
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 15,
        marginBottom: 30,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    forecastItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    forecastDay: {
        fontSize: 16,
        color: '#333',
        width: 50,
    },
    forecastTemp: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    refreshButton: {
        flexDirection: 'row',
        backgroundColor: '#2E7D32',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        alignItems: 'center',
    },
    refreshButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
});
