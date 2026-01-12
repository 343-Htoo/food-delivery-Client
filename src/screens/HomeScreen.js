
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Category from '../components/Category';
import FeaturedRow from '../components/FeaturedRow';
import Carousal from '../components/Carousal';
// Import Lucide Icons
import { Search, MapPin, Settings2 } from 'lucide-react-native';
import { featured } from '../constants';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      {/* Search Bar & Location Header */}
      <View style={styles.headerContainer}>
        <View style={styles.searchSection}>
          <View style={styles.inputContainer}>
            <Search size={20} color="#999" style={styles.icon} />
            <TextInput
              placeholder="Restaurants, groceries, dishes..."
              style={styles.input}
              placeholderTextColor="#999"
            />

            <View style={styles.divider} />

            <View style={styles.locationWrapper}>
              <MapPin size={18} color="#8B5CF6" />
              <Text style={styles.locationText}>New York, NY</Text>
            </View>
          </View>

          {/* Filter Button */}
          <TouchableOpacity style={styles.filterBtn}>
            <Settings2 size={20} color="#fff" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* Categories Section */}
        <Category />

        {/* carousal session */}
        <Carousal />


        {/* Featured Rows */}
        <View style={styles.featuredContainer}>
          {featured.map((item, index) => (
            <FeaturedRow
              key={index}
              title={item.title}
              description={item.description}
              restaurants={item.restaurants}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    backgroundColor: '#fff',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 10,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6', // Lighter grey
    borderRadius: 30,
    paddingHorizontal: 12,
    height: 50,
    // Subtle shadow for the input
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 8,
  },
  locationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    color: '#4B5563',
    fontSize: 13,
    fontWeight: '500',
  },
  filterBtn: {
    backgroundColor: '#8B5CF6', // Violet theme
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredContainer: {
    marginTop: 5,
  }
});