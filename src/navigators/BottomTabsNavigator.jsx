import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Home2, Profile2User, ShoppingBag, User } from 'iconsax-react-nativejs'
import { screens } from '../constants/screens'
import UserScreen from '../screens/UserScreen'
import ProductScreen from '../screens/ProductScreen'
import ProfileScreen from '../screens/ProfileScreen'
import MainStack from './MainStack'

const Tabs = createBottomTabNavigator();

const BottomTabsNavigator = () => {

    const { HOME, PRODUCT, PROFILE, USER } = screens;

    return (
        <Tabs.Navigator
            initialRouteName={USER}
            screenOptions={{
                // bütün tabların yazılarını gizlemek için:
                // tabBarShowLabel: false,

                headerShown: false,

                // aktif sekmenin yazı ve ikon rengi
                tabBarActiveTintColor: "yellowgreen",
                // aktif olmayan sekmelerin yazı ve ikon rengi
                tabBarInactiveTintColor: "gray",

                // aktif / pasif sekmelerin arka plan rengi
                tabBarActiveBackgroundColor: "black",
                tabBarInactiveBackgroundColor: "black",

                tabBarStyle: {
                    backgroundColor: "#000",
                    borderTopWidth: 2,
                    borderTopColor: "black",
                }
            }}
        >
            <Tabs.Screen
                name={HOME}
                component={MainStack}
                options={{
                    title: "Anasayfa",
                    tabBarIcon: ({ focused, color }) => (
                        <Home2 size={focused ? "32" : "24"} color={color} />
                    ),
                    tabBarIconStyle: { marginBottom: 5 }
                }}
            />
            <Tabs.Screen
                name={USER}
                component={UserScreen}
                options={{
                    title: "Kullanıcı",
                    tabBarIcon: ({ focused, color }) => (
                        <User size={focused ? "32" : "24"} color={color} />
                    ),
                    tabBarIconStyle: { marginBottom: 5 },
                    // sekmenin üstünde bildirim rozeti
                    tabBarBadge: 3,
                    tabBarBadgeStyle: {
                        backgroundColor: "green",
                        borderWidth: 1,
                        borderColor: "white",
                        color: "yellow"
                    }
                }}
            />
            <Tabs.Screen
                name={PRODUCT}
                component={ProductScreen}
                options={{
                    title: "Ürün",
                    tabBarIcon: ({ focused, color }) => (
                        <ShoppingBag size={focused ? "32" : "24"} color={color} />
                    ),
                    tabBarIconStyle: { marginBottom: 5 }
                }}
            />
            <Tabs.Screen
                name={PROFILE}
                component={ProfileScreen}
                options={{
                    title: "Profilim",
                    tabBarIcon: ({ focused, color }) => (
                        <Profile2User size={focused ? "32" : "24"} color={color} />
                    ),
                    tabBarIconStyle: { marginBottom: 5 }
                }}
            />
        </Tabs.Navigator>
    )
}

export default BottomTabsNavigator
