
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

import { ArrowLeft, Phone, MessageCircle, User, CheckCircle2, Truck, Timer, MapPin, ShoppingBag } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { featured } from '../constants';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DeliveryScreen() {
    const restaurant = featured[0].restaurants[0];
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            {/* Header & Status Illustration */}
            <View style={styles.headerSection}>
                <View style={styles.topNav}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ArrowLeft color="black" size={24} strokeWidth={2.5} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Delivery Status</Text>
                    <View style={{ width: 45 }} />
                </View>

                <Image
                    source={require('../assets/images/imageApp/ii.png')}
                    style={styles.mainImage}
                />
                <Text style={styles.statusText}>On The Way</Text>
                <View style={styles.timeBadge}>
                    <Timer color="#059669" size={18} />
                    <Text style={styles.arrivalText}> 15-20 mins remaining</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
                {/* 1. Tracking Steps Section */}
                <View style={styles.sectionContainer}>
                    <View style={styles.stepRow}>
                        <CheckCircle2 color="#2ecc71" size={22} />
                        <Text style={styles.stepTextActive}>Order Received</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <CheckCircle2 color="#2ecc71" size={22} />
                        <Text style={styles.stepTextActive}>Preparing your food</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <Truck color="#f1c40f" size={22} />
                        <Text style={styles.stepTextActive}>Out for delivery</Text>
                    </View>
                </View>

                {/* 2. Order Summary Section (New) */}
                <View style={styles.summaryContainer}>
                    <View style={styles.summaryHeader}>
                        <ShoppingBag color="#1E293B" size={20} />
                        <Text style={styles.summaryTitle}>Order Summary</Text>
                    </View>

                    {/* မှာထားတဲ့ အစားအသောက်စာရင်းများ */}
                    {restaurant.dishes.slice(0, 3).map((dish, index) => (
                        <View key={index} style={styles.dishItem}>
                            <Text style={styles.dishQuantity}>1 x</Text>
                            <Text style={styles.dishName}>{dish.name}</Text>
                            <Text style={styles.dishPrice}>${dish.price}</Text>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalText}>Total Amount</Text>
                        <Text style={styles.totalPrice}>$38.48</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Fixed Bottom: Rider Card */}
            <View style={styles.riderCard}>
                <View style={styles.riderInfo}>
                    <View style={styles.avatarPlaceholder}>
                        <User color="white" size={28} />
                    </View>
                    <View style={{ flex: 1, marginLeft: 15 }}>
                        <Text style={styles.riderName}>Aung Aung</Text>
                        <Text style={styles.riderSubtitle}>Heading to your home</Text>
                    </View>
                    <View style={styles.actionButtons}>
                        <TouchableOpacity style={styles.callButton}>
                            <Phone color="white" size={20} fill="white" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFFFFF' },
    headerSection: { alignItems: 'center', padding: 20, backgroundColor: '#F8FAFC', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    topNav: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: 10 },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },
    backButton: { padding: 10, backgroundColor: 'white', borderRadius: 15, elevation: 2 },
    mainImage: { width: 150, height: 150, resizeMode: 'contain' },
    statusText: { fontSize: 24, fontWeight: '800', color: '#1E293B' },
    timeBadge: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
    arrivalText: { fontSize: 15, color: '#059669', fontWeight: '700' },

    sectionContainer: { padding: 25, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
    stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    stepTextActive: { marginLeft: 15, fontSize: 16, fontWeight: '600', color: '#334155' },

    summaryContainer: { padding: 25 },
    summaryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    summaryTitle: { fontSize: 18, fontWeight: '700', marginLeft: 10, color: '#1E293B' },
    dishItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
    dishQuantity: { color: '#059669', fontWeight: 'bold', marginRight: 10 },
    dishName: { flex: 1, color: '#475569', fontSize: 15 },
    dishPrice: { color: '#1E293B', fontWeight: '600' },
    divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 15 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    totalText: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    totalPrice: { fontSize: 18, fontWeight: '800', color: '#059669' },

    riderCard: { margin: 20, padding: 18, backgroundColor: '#1E293B', borderRadius: 25, position: 'absolute', bottom: 0, left: 0, right: 0 },
    riderInfo: { flexDirection: 'row', alignItems: 'center' },
    avatarPlaceholder: { width: 50, height: 50, borderRadius: 18, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center' },
    riderName: { fontSize: 17, fontWeight: 'bold', color: 'white' },
    riderSubtitle: { color: '#94A3B8', fontSize: 12 },
    actionButtons: { flexDirection: 'row' },
    callButton: { padding: 12, backgroundColor: '#10B981', borderRadius: 15 }
});

