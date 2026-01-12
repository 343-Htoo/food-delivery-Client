
import React, { useEffect } from 'react';
import { View, Text, StatusBar, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Card from '../components/Card';
import DishRow from '../components/DishRow'; 
import { ArrowLeft, Star, MapPin } from 'lucide-react-native';
import { useDispatch } from 'react-redux';
import { setRestaurant } from '../slices/restaurantSlice';

export default function RestaurantScreen() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const item = params;
  const dispatch = useDispatch();

  useEffect(() => {
    if (item && item.id) {
      dispatch(setRestaurant({ ...item }));
    }
  }, [item, dispatch]);

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />
      
      {/* Floating View Cart Component */}
      <Card />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.mainImage} />
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <ArrowLeft color="#8B5CF6" size={24} strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        {/* Content Section */}
        <View style={styles.contentWrapper}>
          <View style={styles.infoSection}>
            <Text style={styles.restaurantName}>{item.name}</Text>
            
            <View style={styles.metaInfo}>
              <View style={styles.iconTextRow}>
                <Star size={16} color="#FFB800" fill="#FFB800" />
                <Text style={styles.ratingText}>{item.reviews} Reviews</Text>
              </View>
              
              <View style={styles.iconTextRow}>
                <MapPin size={16} color="#8B5CF6" />
                <Text style={styles.locationText}>{item.location}</Text>
              </View>
            </View>
          </View>

          <View style={styles.menuSection}>
            <Text style={styles.menuTitle}>Menus</Text>
            
            {/* Dish List ကို Component နဲ့ ပတ်ပြီး Render လုပ်ခြင်း */}
            {item.dishes.map((dish) => (
              <DishRow key={dish.id || dish.name} dish={dish} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 320,
  },
  mainImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 45,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
    elevation: 5,
  },
  contentWrapper: {
    marginTop: -80, 
    borderTopLeftRadius: 60,
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 20,
    paddingTop: 30,
    minHeight: 500,
  },
  restaurantName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  metaInfo: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 20,
  },
  iconTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ratingText: { color: '#4B5563', fontSize: 14, fontWeight: '500' },
  locationText: { color: '#4B5563', fontSize: 14, fontWeight: '500' },
  menuSection: {
    marginTop: 25,
    paddingBottom: 100,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#4C1D95',
  },
});