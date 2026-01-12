export const categories = [
    {
        id: 1,
        name: "Pizza",
        image: require("../assets/images/categories/icons8-pizza-96.png")
    },
    {
        id: 2,
        name: "Burgers",
        image: require("../assets/images/categories/icons8-hamburger-96.png")
    },
    {
        id: 3,
        name: "Italian",
        image: require("../assets/images/categories/icons8-spaghetti-96.png")
    },
    {
        id: 4,
        name: "Chinese",
        image: require("../assets/images/categories/icons8-takeout-box-96.png")
    },
    {
        id: 5,
        name: "Drinks",
        image: require("../assets/images/categories/icons8-tropical-drink-96.png")
    },
    {
        id: 6,
        name: "Seafood",
        image: require("../assets/images/categories/icons8-tropical-fish-96.png")
    },
    {
        id: 7,
        name: "Sweets",
        image: require("../assets/images/categories/icons8-cupcake-emoji-96.png")
    }
];


export const featured = [
    {
        id: 1,
        title: 'Hot and Spicy',
        description: 'Feel the heat with these spicy favorites',
        restaurants: [
            {
                id: 1,
                name: 'Papa Johns',
                image: require('../assets/images/restaurants/food.jpg'),
                description: 'Famous for fresh ingredients.',
                rating: 4.5,
                reviews: '1.3k',
                categories: 'Pizza, Fast Food',
                location: '123 Main St, City',
                lng: 16.783803444362395,
                lat: 96.16856719654211,
                dishes: [
                    {
                        id: 1,
                        name: 'Pepperoni Pizza',
                        description: 'Classic pepperoni pizza with mozzarella cheese.',
                        price: 12.99,
                        image: require('../assets/images/dishes/download (2) (1).jpeg')
                    },
                    {
                        id: 2,
                        name: 'Spicy Wings',
                        description: 'Buffalo wings with ranch sauce.',
                        price: 9.99,
                        image: require('../assets/images/dishes/download (3) (1).jpeg')
                    },
                    {
                        id: 3,
                        name: 'Special Burger',
                        description: 'A burger with everything on it.',
                        price: 8.50,
                        image: require('../assets/images/dishes/images (1) (1).jpeg')
                    },
                    {
                        id: 4,
                        name: 'Gourmet Pasta',
                        description: 'Handmade pasta with fresh herbs.',
                        price: 15.50,
                        image: require('../assets/images/dishes/download (4) (1).jpeg')
                    },
                    {
                        id: 6,
                        name: 'Signature Coffee',
                        description: 'Locally sourced coffee beans.',
                        price: 4.50,
                        image: require('../assets/images/dishes/images (3).jpeg')
                    },
                    {
                        id: 5,
                        name: 'Grilled Platter',
                        description: 'A mix of grilled meats and veggies.',
                        price: 18.99,
                        image: require('../assets/images/dishes/images (2).jpeg')
                    }
                ]
            },
            {
                id: 2,
                name: 'The Spicy Noodle Hub',
                image: require('../assets/images/restaurants/food.jpg'), // သင့်ဆီမှာရှိတဲ့ ပုံလမ်းကြောင်း ပြောင်းပေးပါ
                description: 'Authentic fiery noodles and asian fusion.',
                rating: 4.8,
                reviews: '2.1k',
                categories: 'Noodles, Asian, Spicy',
                location: '456 Spicy Road, Downtown',
                lng: 16.7900,
                lat: 96.1600,
                dishes: [
                    {
                        id: 10,
                        name: 'Ghost Pepper Ramen',
                        description: 'Extremely spicy ramen with pork slices and soft egg.',
                        price: 11.50,
                        image: require('../assets/images/dishes/download (2) (1).jpeg')
                    },
                    {
                        id: 11,
                        name: 'Szechuan Chicken',
                        description: 'Stir-fried chicken with dried chilies and peppercorns.',
                        price: 13.00,
                        image: require('../assets/images/dishes/download (3) (1).jpeg')
                    },
                    {
                        id: 12,
                        name: 'Thai Tom Yum Soup',
                        description: 'Sour and spicy soup with shrimp and mushrooms.',
                        price: 10.50,
                        image: require('../assets/images/dishes/images (2).jpeg')
                    }
                ]
            },
            {
                id: 3,
                name: 'Fire Burger House',
                image: require('../assets/images/restaurants/food.jpg'),
                description: 'The ultimate destination for spicy burger lovers.',
                rating: 4.2,
                reviews: '850',
                categories: 'Burgers, American, Spicy',
                location: '789 Chili Lane, West Side',
                lng: 16.8001,
                lat: 96.1500,
                dishes: [
                    {
                        id: 21,
                        name: 'Hellfire Beef Burger',
                        description: 'Double beef patty with jalapenos and habanero sauce.',
                        price: 10.99,
                        image: require('../assets/images/dishes/images (1) (1).jpeg')
                    },
                    {
                        id: 22,
                        name: 'Spicy Zinger Stack',
                        description: 'Crispy fried chicken with spicy mayo and slaw.',
                        price: 8.99,
                        image: require('../assets/images/dishes/download (3) (1).jpeg')
                    },
                    {
                        id: 23,
                        name: 'Volcano Fries',
                        description: 'Large fries topped with melted cheese and chili flakes.',
                        price: 5.50,
                        image: require('../assets/images/dishes/images (2).jpeg')
                    }
                ]
            }
        ]
    },
];