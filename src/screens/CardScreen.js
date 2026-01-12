
import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { ArrowLeft, Minus, Plus } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Redux Selectors & Actions
import { selectRestaurant } from '../slices/restaurantSlice';
import { removeFromCart, selectCartTotal, selectGroupCartItem } from '../slices/CardSlice';

export default function CardScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const restaurant = useSelector(selectRestaurant);
  const cartTotal = useSelector(selectCartTotal);
  const groupItems = useSelector(selectGroupCartItem);
  const delivery = 2;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <ArrowLeft color="#8B5CF6" size={24} strokeWidth={3} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Your Cart</Text>
          <Text style={styles.headerSubtitle}>{restaurant?.name || 'Restaurant'}</Text>
        </View>
      </View>

      {/* Delivery Bar */}
      <View style={styles.deliveryBar}>
        <Image
          source={require('../assets/images/imageApp/delivery.jpg')}
          style={styles.deliveryImg}
        />
        <Text style={styles.deliveryText}>Delivery in 20-30 min</Text>
        <TouchableOpacity>
          <Text style={styles.changeLink}>Change</Text>
        </TouchableOpacity>
      </View>

      {/* Scrollable Items */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollList}>
        {Object.entries(groupItems).map(([key, items]) => {
          const dish = items[0];
          return (
            <View key={key} style={styles.cartItem}>
              <Text style={styles.itemQuantity}>{items.length} x</Text>
              <Image source={dish.image} style={styles.dishThumb} />
              <Text style={styles.dishName} numberOfLines={1}>{dish.name}</Text>
              <Text style={styles.dishPrice}>${(dish.price * items.length).toFixed(2)}</Text>

              <TouchableOpacity
                onPress={() => dispatch(removeFromCart({ id: dish.id }))}
                style={styles.actionBtn}
              >
                <Minus color="white" size={14} strokeWidth={4} />
              </TouchableOpacity>
            </View>
          );
        })}
      </ScrollView>

      {/* Payment Summary Footer */}
      <View style={styles.footer}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>${cartTotal.toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>${delivery}</Text>
        </View>
        <View style={[styles.summaryRow, { marginTop: 10, marginBottom: 20 }]}>
          <Text style={styles.totalLabel}>Order Total</Text>
          <Text style={styles.totalValue}>${(cartTotal + delivery).toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('OrderPreparing')}
          style={styles.placeOrderBtn}
        >
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF',
  },
  backBtn: {
    backgroundColor: '#F3E8FF',
    padding: 8,
    borderRadius: 12,
  },
  headerTitleContainer: {
    marginLeft: 15,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  deliveryBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DDD6FE',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  deliveryImg: {
    width: 45,
    height: 45,
    borderRadius: 25,
  },
  deliveryText: {
    flex: 1,
    marginLeft: 15,
    fontWeight: '600',
    color: '#4C1D95',
  },
  changeLink: {
    color: '#8B5CF6',
    fontWeight: 'bold',
  },
  scrollList: {
    padding: 20,
    paddingBottom: 40,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  itemQuantity: {
    color: '#8B5CF6',
    fontWeight: '800',
    fontSize: 14,
    width: 35,
  },
  dishThumb: {
    width: 55,
    height: 55,
    borderRadius: 12,
  },
  dishName: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  dishPrice: {
    fontWeight: '800',
    fontSize: 15,
    color: 'green',
    marginRight: 15,
  },
  actionBtn: {
    backgroundColor: '#8B5CF6',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    backgroundColor: '#8B5CF6',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    padding: 25,
    paddingBottom: 35,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: { color: '#EDE9FE', fontSize: 16 },
  summaryValue: { color: '#EDE9FE', fontSize: 16, fontWeight: '600' },
  totalLabel: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  totalValue: { color: '#FFF', fontSize: 20, fontWeight: '800' },
  placeOrderBtn: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  placeOrderText: {
    color: '#8B5CF6',
    fontSize: 18,
    fontWeight: '900',
  }
});