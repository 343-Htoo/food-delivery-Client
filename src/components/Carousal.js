import React, { useState, useEffect, useRef } from 'react';
import {
    StyleSheet,
    View,
    FlatList,
    Image,
    Dimensions,
    Animated,
} from 'react-native';

const { width } = Dimensions.get('window');

const DATA = [
    { id: '1', image: require('../assets/images/carousals/carousal1.jpg') },
    { id: '2', image: require('../assets/images/carousals/carousal2.jpg') },
    { id: '3', image: require('../assets/images/carousals/carousal3.jpg') },
];

const Carousal = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef(null);
    const scrollX = useRef(new Animated.Value(0)).current;

    // Autoscroll logic
    useEffect(() => {
        let timer = setInterval(() => {
            let nextIndex = activeIndex === DATA.length - 1 ? 0 : activeIndex + 1;

            // flatListRef ရှိမရှိ စစ်ဆေးပြီးမှ scroll လုပ်ပါ
            flatListRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
            });
            setActiveIndex(nextIndex);
        }, 3500);

        return () => clearInterval(timer);
    }, [activeIndex]);

    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        { useNativeDriver: false }
    );

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={DATA}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                // လက်နဲ့ ဆွဲရွှေ့တဲ့အခါ index ပြောင်းဖို့
                onMomentumScrollEnd={(event) => {
                    const newIndex = Math.round(event.nativeEvent.contentOffset.x / width);
                    setActiveIndex(newIndex);
                }}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={item.image} style={styles.image} />
                    </View>
                )}
            />

            {/* Render Dot Indicator */}
            <View style={styles.dotContainer}>
                {DATA.map((_, i) => {
                    const inputRange = [(i - 1) * width, i * width, (i + 1) * width];

                    const dotWidth = scrollX.interpolate({
                        inputRange,
                        outputRange: [8, 20, 8],
                        extrapolate: 'clamp',
                    });

                    const opacity = scrollX.interpolate({
                        inputRange,
                        outputRange: [0.3, 1, 0.3],
                        extrapolate: 'clamp',
                    });

                    return (
                        <Animated.View
                            key={i}
                            style={[styles.dot, { width: dotWidth, opacity }]}
                        />
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: 20,
    },
    card: {
        width: width,
        justifyContent: 'center',
        alignItems: 'center',
        // Shadow properties for iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    image: {
        width: width * 0.92, // ဘေးဘက်မှာ margin လေးကျန်အောင်
        height: 200,
        borderRadius: 20,
        resizeMode: 'cover',
        // Elevation for Android
        elevation: 10,
    },
    dotContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 15,
    },
    dot: {
        height: 8,
        borderRadius: 4,
        backgroundColor: '#5A67D8', // သင့် app theme အရ အရောင်ပြောင်းနိုင်ပါတယ်
        marginHorizontal: 4,
    },
});

export default Carousal;