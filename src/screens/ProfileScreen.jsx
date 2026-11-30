import { Text, View } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native'

const ProfileScreen = () => {

    // gönderilen parametrelere useRoute hooku ile erişiriz
    const route = useRoute();

    // ?. -> parametre gelmediyse uygulama çökmesin diye
    const name = route?.params?.name;
    const id = route?.params?.id;

    return (
        <View style={{ flex: 1, justifyContent: "center" }}>
            <Text style={{ textAlign: "center", fontSize: 25 }}>
                {name} isimli kullanıcının profilini inceliyorsunuz.
            </Text>
            <Text style={{ textAlign: "center", fontSize: 25 }}>
                ID: {id}
            </Text>
        </View>
    )
}

export default ProfileScreen
