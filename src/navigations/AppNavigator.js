import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import RestaurantScreen from "../screens/RestaurantScreen";
import CardScreen from "../screens/CardScreen";
import OrderPreparing from "../screens/OrderPreparing";
import DeliveryScreen from "../screens/DeliveryScreen";
import { CardStyleInterpolators } from '@react-navigation/stack';
import { NavigationContainer } from "@react-navigation/native";

const Stack = createNativeStackNavigator();

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerShown: false,
                    // Screen ကူးတဲ့အခါ iOS ပုံစံ Slide ဖြစ်အောင် လုပ်ခြင်း
                    cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
                }}

            >
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Restaurant" component={RestaurantScreen} />
                <Stack.Screen
                    name="CardScreen"
                    component={CardScreen}
                    options={{
                        presentation: 'modal',
                        cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS, // အောက်မှ အပေါ်သို့ တက်မည်

                    }}

                />
                <Stack.Screen name="OrderPreparing" options={{ presentation: 'fullScreenModal' }} component={OrderPreparing} />
                <Stack.Screen name="Delivery" options={{ presentation: 'fullScreenModal' }} component={DeliveryScreen} />
            </Stack.Navigator>
        </NavigationContainer>

    )
}






