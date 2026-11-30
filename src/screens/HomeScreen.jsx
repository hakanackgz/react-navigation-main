import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { screens } from '../constants/screens'

const HomeScreen = () => {

    const navigation = useNavigation();

    const { PRODUCT, PROFILE, USER } = screens;

    return (
        <View style={{ flex: 1 }}>

            <TouchableOpacity
                style={styles.btn}
                onPress={() => navigation.navigate(USER)}
            >
                <Text>Kullanıcı Sayfasına Git</Text>
            </TouchableOpacity>

            {/* ikinci parametre olarak gönderilen nesne, gidilen sayfaya "params" olarak ulaşır */}
            <TouchableOpacity
                style={[styles.btn, { backgroundColor: "red" }]}
                onPress={() => navigation.navigate(PROFILE, { id: 12, name: "Mehmet" })}
            >
                <Text>Kendi Profiline Git</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.btn, { backgroundColor: "orange" }]}
                onPress={() => navigation.navigate(PRODUCT)}
            >
                <Text>Ürün Sayfasına Direkt Git</Text>
            </TouchableOpacity>

        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    btn: {
        backgroundColor: "lightblue",
        margin: "auto",
        padding: 10,
        borderRadius: 15,
    }
})
