import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { getStoredUser, signOut } from '../services/auth';

export default function HomePage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const stored = await getStoredUser();

            if (!stored) {
                router.replace('/login');
            } else {
                setUser(stored);
            }

            setLoading(false);
        };

        checkUser();
    }, []);

    async function handleLogout() {
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        setLoading(true);
                        try {
                            await signOut();
                            router.replace('/login');
                        } catch (err: any) {
                            Alert.alert('Logout Error', err?.message);
                        } finally {
                            setLoading(false);
                        }
                    }
                }
            ]
        );
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
            
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Welcome Back! 👋</Text>
                    <Text style={styles.headerName}>{user?.nama || 'Student'}</Text>
                </View>
                <TouchableOpacity 
                    style={styles.avatarContainer}
                    onPress={handleLogout}
                >
                    <Text style={styles.avatarText}>
                        {user?.nama?.charAt(0).toUpperCase() || 'S'}
                    </Text>
                </TouchableOpacity>
            </View>

            <ScrollView 
                style={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.profileHeader}>
                        <View style={styles.profileIconContainer}>
                            <Text style={styles.profileIcon}>👤</Text>
                        </View>
                        <Text style={styles.cardTitle}>Student Profile</Text>
                    </View>

                    <View style={styles.infoContainer}>
                        <InfoRow label="Full Name" value={user?.nama} icon="👨‍🎓" />
                        <InfoRow label="Email" value={user?.email} icon="📧" />
                        <InfoRow label="NIM" value={user?.nim} icon="🆔" />
                        <InfoRow label="Program Studi" value={user?.jurusan} icon="📚" />
                    </View>
                </View>

                {/* Stats Cards */}
                <View style={styles.statsContainer}>
                    <View style={[styles.statCard, { backgroundColor: '#EEF2FF' }]}>
                        <Text style={styles.statIcon}>📖</Text>
                        <Text style={styles.statValue}>{user.semester}</Text>
                        <Text style={styles.statLabel}>Semester</Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: '#FEF3C7' }]}>
                        <Text style={styles.statIcon}>⭐</Text>
                        <Text style={styles.statValue}>{user.ipk}</Text>
                        <Text style={styles.statLabel}>IPK</Text>
                    </View>
                    <View style={[styles.statCard, { backgroundColor: '#D1FAE5' }]}>
                        <Text style={styles.statIcon}>✅</Text>
                        <Text style={styles.statValue}>{user.sks}</Text>
                        <Text style={styles.statLabel}>Total SKS</Text>
                    </View>
                </View>

                {/* Logout Button */}
                <TouchableOpacity 
                    style={styles.logoutButton}
                    onPress={handleLogout}
                    activeOpacity={0.8}
                >
                    <Text style={styles.logoutIcon}>🚪</Text>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <View style={{ height: 24 }} />
            </ScrollView>
        </View>
    );
}

const InfoRow = ({ label, value, icon }: { label: string; value?: string; icon: string }) => (
    <View style={styles.infoRow}>
        <View style={styles.infoLeft}>
            <Text style={styles.infoIcon}>{icon}</Text>
            <Text style={styles.infoLabel}>{label}</Text>
        </View>
        <Text style={styles.infoValue}>{value || 'N/A'}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
    },
    header: {
        backgroundColor: '#4F46E5',
        paddingTop: 60,
        paddingBottom: 32,
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    greeting: {
        fontSize: 16,
        color: '#C7D2FE',
        marginBottom: 4,
    },
    headerName: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    avatarContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#4F46E5',
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        marginTop: -16,
    },
    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    profileHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    profileIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    profileIcon: {
        fontSize: 24,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#111827',
    },
    infoContainer: {
        gap: 16,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    infoLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    infoIcon: {
        fontSize: 20,
    },
    infoLabel: {
        fontSize: 14,
        color: '#6B7280',
        fontWeight: '500',
    },
    infoValue: {
        fontSize: 15,
        color: '#111827',
        fontWeight: '600',
        maxWidth: '50%',
        textAlign: 'right',
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        gap: 4,
    },
    statIcon: {
        fontSize: 28,
        marginBottom: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
    },
    statLabel: {
        fontSize: 12,
        color: '#6B7280',
        fontWeight: '500',
    },
    logoutButton: {
        backgroundColor: '#FEE2E2',
        borderRadius: 16,
        paddingVertical: 18,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: '#FECACA',
    },
    logoutIcon: {
        fontSize: 20,
    },
    logoutText: {
        color: '#DC2626',
        fontSize: 16,
        fontWeight: '600',
    },
});