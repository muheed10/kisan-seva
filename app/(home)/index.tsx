import { SignedIn, SignedOut, useAuth, useUser } from '@clerk/clerk-expo'
import { Link, Redirect, useRouter } from 'expo-router'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Page() {
    const { user } = useUser()
    const { signOut } = useAuth()
    const router = useRouter()

    const handleSignOut = async () => {
        try {
            await signOut()
        } catch (err) {
            console.error('Error signing out:', err)
        }
    }

    const features = [
        { name: 'Market Place', route: '/(home)/marketplace', icon: '🛒' },
        { name: 'Govt Subsidies', route: '/(home)/subsidies', icon: '📜' },
        { name: 'Weather Report', route: '/(home)/weather', icon: '☁️' },
        { name: 'Agriculture News', route: '/(home)/news', icon: '📰' },
    ]

    return (
        <View style={styles.container}>
            <SignedIn>
                <View style={styles.header}>
                    <Text style={styles.welcomeText}>Welcome, {user?.firstName || user?.emailAddresses[0]?.emailAddress}!</Text>
                    <Text style={styles.subText}>Kisan Seva Dashboard</Text>
                </View>

                <ScrollView contentContainerStyle={styles.grid}>
                    {features.map((feature, index) => (
                        <Link key={index} href={feature.route as any} asChild>
                            <TouchableOpacity style={styles.card}>
                                <Text style={styles.cardIcon}>{feature.icon}</Text>
                                <Text style={styles.cardText}>{feature.name}</Text>
                            </TouchableOpacity>
                        </Link>
                    ))}
                </ScrollView>

                <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
                    <Text style={styles.signOutText}>Sign Out</Text>
                </TouchableOpacity>
            </SignedIn>
            <SignedOut>
                <Redirect href="/sign-in" />
            </SignedOut>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5', // Light background
        padding: 20,
    },
    header: {
        marginTop: 40,
        marginBottom: 30,
        alignItems: 'center',
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#388E3C', // Darker Green
        textAlign: 'center',
    },
    subText: {
        fontSize: 16,
        color: '#666',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    card: {
        width: '48%', // Two columns
        backgroundColor: '#4CAF50', // Green Theme
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3, // Shadow for Android
        shadowColor: '#000', // Shadow for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        aspectRatio: 1, // Square cards
    },
    cardIcon: {
        fontSize: 40,
        marginBottom: 10,
        color: '#FFF',
    },
    cardText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    signOutButton: {
        backgroundColor: '#d32f2f', // Red
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    signOutText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
})
