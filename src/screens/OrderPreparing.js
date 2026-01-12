import { View, Text, Image, StyleSheet, Animated } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'

export default function OrderPreparing() {
  const navigation = useNavigation();
  
  // Animation values သတ်မှတ်ခြင်း
  const fadeAnim = useRef(new Animated.Value(0)).current; // ပွင့်လာဖို့
  const scaleAnim = useRef(new Animated.Value(1)).current; // ပုံ ကြီး/သေး လုပ်ဖို့

  useEffect(() => {
    // 1. Fade In Animation (စာသားနဲ့ပုံ ဖြည်းဖြည်းချင်းပေါ်လာမယ်)
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // 2. Pulse Animation (ပုံကို တုန်ခါနေစေမယ် - CSS animation-iteration-count: infinite ပုံစံ)
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 3. Navigation (၃ စက္ကန့်ပြည့်ရင် နောက် screen သွားမယ်)
    const timer = setTimeout(() => {
      navigation.replace('Delivery');
    }, 3000);

    return () => clearTimeout(timer); 
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        
        <Animated.Image 
          source={require('../assets/images/imageApp/imageDeli.jpg')}
          style={[
            styles.image, 
            { transform: [{ scale: scaleAnim }] }
          ]}
          resizeMode="contain"
        />

        <Text style={styles.text}>Order Preparing...</Text>
        <Text style={styles.subText}>သင့် Order ကို ပို့ဆောင်နေပါပြီ</Text>
        
      </Animated.View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 30,
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6d1569ff', 
  },
  subText: {
    fontSize: 14,
    color: 'gray',
    marginTop: 10,
  }
});