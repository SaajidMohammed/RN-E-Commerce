import React from 'react';
import { Tabs } from 'expo-router';
import { Home, User, ShoppingCart, Menu } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import { useStore } from '../../context/StoreContext';
import { View, Text, StyleSheet } from 'react-native';

export default function TabLayout() {
    const { cart } = useStore();

    // Calculate total items for the badge
    const cartItemCount = cart.reduce((acc: any, item: { quantity: any; }) => acc + item.quantity, 0);

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors.light.tabBarActive,
                tabBarInactiveTintColor: Colors.light.textMuted,
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 10,
                    backgroundColor: Colors.light.white,
                    borderTopWidth: 1,
                    borderTopColor: Colors.light.borderLight,
                },
                headerShown: false, // We use our custom Header component in the screens
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <Home size={24} color={color} />,
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'You',
                    tabBarIcon: ({ color }) => <User size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ color }) => (
                        <View>
                            <ShoppingCart size={24} color={color} />
                            {cartItemCount > 0 && (
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>{cartItemCount}</Text>
                                </View>
                            )}
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="menu"
                options={{
                    title: 'Menu',
                    tabBarIcon: ({ color }) => <Menu size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    badge: {
        position: 'absolute',
        right: -6,
        top: -3,
        backgroundColor: Colors.light.buttonBuyNow, // Amazon Orange for the badge
        borderRadius: 10,
        width: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    badgeText: {
        color: Colors.light.white,
        fontSize: 10,
        fontWeight: 'bold',
    },
});