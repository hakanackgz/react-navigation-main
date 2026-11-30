import { Image } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { Home, Profile2User, ShoppingBag, User } from 'iconsax-react-nativejs'
import { screens } from '../constants/screens'
import ProductScreen from '../screens/ProductScreen'
import ProfileScreen from '../screens/ProfileScreen'
import UserScreen from '../screens/UserScreen'
import BottomTabsNavigator from './BottomTabsNavigator'

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {

    const { HOME, PRODUCT, PROFILE, USER } = screens;

    return (
        <Drawer.Navigator
            screenOptions={{
                // seçili olan drawer itemının rengi
                drawerActiveTintColor: "green",
                drawerActiveBackgroundColor: "rgba(0,255,0,0.3)",

                // seçili olmayan drawer itemlarının rengi
                drawerInactiveTintColor: "gray",
                drawerInactiveBackgroundColor: "white",

                // drawerın kendisini stillendirme
                drawerStyle: {
                    backgroundColor: "white",
                    borderRightWidth: 5,
                    borderColor: "red",
                    // width: "20%"
                },

                // drawer içindeki her bir item
                drawerItemStyle: {
                    padding: 3,
                    marginBottom: 5,
                    borderRadius: 20
                },

                // header gizli
                headerShown: false,

                // drawerType: "permanent" -> sürekli açık
                // drawerType: "back"      -> ekranın arkasında
                drawerType: "front",

                // drawer sağdan açılır
                drawerPosition: "right",

                // header açılırsa arka planına resim koyar
                headerBackground: () => (
                    <Image
                        style={{ width: "100%", height: "100%" }}
                        source={require('../assets/header-bg.jpg')}
                    />
                )
            }}
        >
            <Drawer.Screen
                name={HOME}
                component={BottomTabsNavigator}
                options={{
                    drawerLabel: "ANASAYFA",
                    drawerIcon: ({ focused, color }) => (<Home size={focused ? 30 : 25} color={color} />)
                }}
            />
            <Drawer.Screen
                name={PRODUCT}
                component={ProductScreen}
                options={{
                    drawerLabel: "ÜRÜNLER",
                    drawerIcon: ({ focused, color }) => (<ShoppingBag size={focused ? 30 : 25} color={color} />)
                }}
            />
            <Drawer.Screen
                name={PROFILE}
                component={ProfileScreen}
                options={{
                    drawerLabel: "PROFİL",
                    drawerIcon: ({ focused, color }) => (<User size={focused ? 30 : 25} color={color} />)
                }}
            />
            <Drawer.Screen
                name={USER}
                component={UserScreen}
                options={{
                    drawerLabel: "KULLANICILAR",
                    drawerIcon: ({ focused, color }) => (<Profile2User size={focused ? 30 : 25} color={color} />)
                }}
            />
        </Drawer.Navigator>
    )
}

export default DrawerNavigator
