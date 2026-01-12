
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { selectCartItems, selectCartTotal } from '../slices/CardSlice';
import { ShoppingCart } from 'lucide-react-native';

export default function Card() {
    const navigation = useNavigation();
    
    // Redux ကနေ Data ယူခြင်း
    const cartItems = useSelector(selectCartItems) || [];
    const totalPrice = useSelector(selectCartTotal);

    // Cart ထဲမှာ ပစ္စည်းမရှိရင် ဘာမှမပြပါဘူး
    if (!cartItems.length) return null;

    return (
        <View style={styles.floatingContainer}>
            <TouchableOpacity
                onPress={() => navigation.navigate('CardScreen')}
                style={styles.button}
                activeOpacity={0.9}
            >
                {/* Icon နှင့် Messenger Badge အပိုင်း */}
                <View style={styles.iconWrapper}>
                    <ShoppingCart color="#b20e84" size={26} strokeWidth={2.5} />
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{cartItems.length}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    floatingContainer: {
        position: 'absolute',
        top: 40, 
        right:20,
        paddingHorizontal: 20,
        zIndex: 100,
    },
  button: {
    backgroundColor: 'white', 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 50,

    // --- Shadow Section ---
    
    // Android အတွက် (နံပါတ်ကြီးလေ အရိပ်ထွက်လေ)
    elevation: 10, 

    shadowColor: '#000',
    shadowOffset: { 
      width: 0,   
      height: 4    
    },
    shadowOpacity: 0.3, // အရိပ်ရဲ့ အကြည်နှုန်း
    shadowRadius: 6,    // အရိပ် ဘယ်လောက် ဝေဝါးမလဲ (Blur)
  },
    iconWrapper: {
        position: 'relative', // Badge လေးနေရာချဖို့အတွက်
        padding: 5,
    },
    badge: {
        position: 'absolute',
        right: -5,
        top: -5,
        backgroundColor: '#FF3B30', // အနီရောင် (Alert ပုံစံ)
        minWidth: 18,
        height: 18,
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'white', // ပိုပေါ်လွင်အောင် အဖြူလိုင်းလေးပတ်ခြင်း
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '900',
    },
   
});