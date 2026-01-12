import { View, Text, Image, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';

export default function RestaurantCard({ items }) {
    const navigation = useNavigation();
    const dispatch = useDispatch()
  
    

   
  return (
    <TouchableWithoutFeedback
      onPress={() =>navigation.navigate('Restaurant', {...items})}
    >
      <View style={styles.card}>
        {/* Image Container */}
        <Image source={items.image} style={styles.image} />
        
        {/* Content Container */}
        <View style={styles.details}>
          <Text style={styles.title}>{items.name}</Text>
          
          {/* Rating & Categories Row */}
          <View style={styles.infoRow}>
            {/* <Icon name="star" size={16} color="#FFD700" /> */}
            <Text style={styles.ratingText}>
               {items.rating} <Text style={styles.reviewText}>({items.reviews} reviews)</Text> • <Text style={styles.categoryText}>{items.categories}</Text>
            </Text>
          </View>

          {/* Location Row */}
          <View style={styles.infoRow}>
            {/* <Icon name="location-sharp" size={16} color="gray" /> */}
            <Text style={styles.locationText}>{items.location}</Text>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 15,
    width: 260,
    // iOS Shadows
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    // Android Shadows
    elevation: 4,
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: 140,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  details: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 13,
    marginLeft: 5,
    color: '#444',
  },
  reviewText: {
    color: 'gray',
  },
  categoryText: {
    fontWeight: '600',
    color: '#444',
  },
  locationText: {
    fontSize: 13,
    marginLeft: 5,
    color: 'gray',
  },
});