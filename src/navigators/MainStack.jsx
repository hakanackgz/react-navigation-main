import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useNavigation } from '@react-navigation/native'
import { screens } from '../constants/screens'

const Stack = createNativeStackNavigator();

// ! component={() => ...} şeklinde satır içi fonksiyon vermek her renderda ekranı
// ! sıfırdan oluşturur ve uyarı verir. Bu yüzden ekranları ayrı component olarak tanımlıyoruz.

const Home1 = () => {
    const navigation = useNavigation();
    return (
        // iç içe navigatörlerde: önce dış ekranın adı, sonra { screen: içteki ekran }
        <TouchableOpacity onPress={() => navigation.navigate(screens.HOME, { screen: 'Home2' })}>
            <Text>HomeStack 1. sayfa</Text>
        </TouchableOpacity>
    )
}

const Home2 = () => {
    const navigation = useNavigation();
    return (
        <TouchableOpacity onPress={() => navigation.navigate(screens.HOME, { screen: 'Home3' })}>
            <Text>HomeStack 2. sayfa</Text>
        </TouchableOpacity>
    )
}

const Home3 = () => {
    const navigation = useNavigation();
    return (
        <TouchableOpacity onPress={() => navigation.navigate(screens.PRODUCT)}>
            <Text>Profilim ekranına git</Text>
        </TouchableOpacity>
    )
}

const MainStack = () => {
    return (
        <Stack.Navigator initialRouteName='Home1'>
            <Stack.Screen name='Home1' component={Home1} />
            <Stack.Screen name='Home2' component={Home2} />
            <Stack.Screen name='Home3' component={Home3} />
        </Stack.Navigator>
    )
}

export default MainStack
