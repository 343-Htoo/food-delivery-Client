
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native' // Added Image
import React, { useState } from 'react'
// 1. IMPORT your data here
import { categories } from '../constants' 

export default function Category() {

  const [activeCategory , setActiveCategory] = useState(null);
  return (
    
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }} 
        style={{ marginVertical: 10 }}
      >
        {categories.map((category, index) => {
          // active categroy logic
          let isActive = category.id === activeCategory;
          let bgColor = isActive ? '#83076cff' : '#f3f4f6';
          let textColor = isActive ? '#83076cff' : '#000';
          return (
            <View key={index} style={{ alignItems: 'center', marginRight: 20 }}>
              <TouchableOpacity
                onPress={() => setActiveCategory(category.id)}
              >
                <View style={{ backgroundColor: bgColor, padding: 10, borderRadius: 50}}>
                   <Image 
                    source={category.image} 
                    style={{ width: 45, height: 45 }} 
                  />
                </View>
                <Text style={{ textAlign: 'center', fontSize: 12, marginTop: 5 , color:textColor}}>
                  {category.name}
                </Text>
              </TouchableOpacity>
            </View>
          )
        })}
      </ScrollView>
    </View>

    
  )
}