import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
import RestaurantCard from './RestaurantCard'

export default function FeaturedRow({ title, description, restaurants }) {
    
    
  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Restaurants List (Horizontal) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {
          restaurants?.map((restaurant, index) => {
            return (
              <RestaurantCard
                key={index}
                items={restaurant}
              />
            )
          })
        }
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937', // Dark gray/black
  },
  description: {
    fontSize: 12,
    color: '#6b7280', // Light gray
  },
  seeAllText: {
    color: '#fb923c', // Orange theme color
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  }
});