import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { screens } from '../constants/screens'

const UserScreen = () => {

    const navigation = useNavigation();

    // push ve popToTop sadece Stack navigatörde vardır.
    // Bu ekran Tab/Drawer içinde açıldığı için, fonksiyon yoksa uygulama çökmesin diye kontrol ediyoruz.
    const handlePush = () => {
        if (navigation.push) navigation.push(screens.USER);
        else navigation.navigate(screens.USER);
    }

    const handlePopToTop = () => {
        if (navigation.popToTop) navigation.popToTop();
        else navigation.navigate(screens.HOME);
    }

    return (
        <View style={{ flex: 1, justifyContent: "center", gap: 10 }}>

            <TouchableOpacity
                style={[styles.backBtn, { backgroundColor: "green" }]}
                onPress={handlePush}
            >
                <Text style={styles.backBtnText}>User sayfasına tekrar git.</Text>
            </TouchableOpacity>

            {/* geri gidilecek sayfa varsa butonu göster */}
            {navigation.canGoBack() && (
                <TouchableOpacity
                    style={styles.backBtn}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backBtnText}>Geri Git</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={[styles.backBtn, { backgroundColor: "yellow" }]}
                onPress={handlePopToTop}
            >
                <Text style={[styles.backBtnText, { color: "black" }]}>En Başa Git</Text>
            </TouchableOpacity>
        </View>
    )
}

export default UserScreen

const styles = StyleSheet.create({
    backBtn: {
        backgroundColor: "tomato",
        marginHorizontal: "auto",
        borderWidth: 1,
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 15
    },
    backBtnText: {
        color: "white"
    }
})
