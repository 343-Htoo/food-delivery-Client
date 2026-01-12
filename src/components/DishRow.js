import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, selectCartItemsById } from '../slices/CardSlice';

const DishRow = ({ dish }) => {
  const dispatch = useDispatch();


  // လက်ရှိ dish.id နဲ့ Cart ထဲမှာ ဘယ်နှစ်ခုရှိနေလဲဆိုတာကို select လုပ်တာပါ
  const totalItems = useSelector(state => selectCartItemsById(state, dish.id));
  console.log("Item amount", totalItems);

  const handleIncrease = () => {
    dispatch(addToCart({ ...dish }));
  };

  const handleDecrease = () => {
    if (totalItems.length > 0) {
      dispatch(removeFromCart({ id: dish.id }));
    }
  };

  return (
    <View style={styles.dishCard}>
      <Image source={dish.image} style={styles.dishImage} />

      <View style={styles.dishDetails}>
        <Text style={styles.dishName}>{dish.name}</Text>
        <Text style={styles.dishDesc} numberOfLines={2}>{dish.description}</Text>
        <Text style={styles.dishPrice}>${dish.price}</Text>
      </View>

      <View style={styles.quantityControls}>
        <TouchableOpacity
          onPress={handleDecrease}
          style={[styles.qtyBtn, totalItems.length === 0 && { backgroundColor: '#D1D5DB' }]}
          disabled={totalItems.length === 0}
        >
          <Minus color="#FFF" size={16} strokeWidth={3} />
        </TouchableOpacity>

        <Text style={styles.qtyCount}>{totalItems.length}</Text>

        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={handleIncrease}
        >
          <Plus color="#FFF" size={16} strokeWidth={3} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DishRow;

const styles = StyleSheet.create({
  dishCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 15,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dishImage: {
    width: 75,
    height: 75,
    borderRadius: 15,
  },
  dishDetails: {
    flex: 1,
    marginLeft: 12,
  },
  dishName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  dishDesc: {
    fontSize: 12,
    color: '#6B7280',
    marginVertical: 3,
  },
  dishPrice: {
    fontSize: 15,
    fontWeight: '800',
    color: '#8B5CF6',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    backgroundColor: '#8B5CF6',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyCount: {
    fontSize: 16,
    fontWeight: '700',
    minWidth: 20,
    textAlign: 'center',
  }
});