import { useAuth } from '@/contexts/Auth'
import React, { useState } from 'react'
import { Alert, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native'
import NinjaSpinner from '../NinjaSpinner'

const Logout = () => {
    const { signOut } = useAuth()

    const [loading, setLoading] = useState(false)

    const showLogoutAlert = () => {
        Alert.alert("Confirm", "Are you sure you want to logout?", [
            {
                text: "Cancel",
                onPress: () => console.log('cancel logout'),
                style: 'cancel'
            },
            {
                text: "Logout",
                onPress: () => signOutFn(),
                style: 'destructive'
            }
        ])
    };

    const signOutFn = () => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
            signOut()
        }, 1000);

    }

    return (
        <TouchableOpacity
            style={{
                borderRadius: 50,
                overflow: 'hidden',
                width: 50,
                height: 50,
            }}
            onPress={showLogoutAlert}
        >
            {
                loading ? <NinjaSpinner /> :

                    <ImageBackground
                        source={require("@/assets/images/exit.jpg")}
                        style={{ flex: 1, width: 50, height: 50, borderRadius: 50 }}
                        resizeMethod='resize'
                        resizeMode='stretch'
                    ></ImageBackground>
            }
        </TouchableOpacity>
    )
}

export default Logout

const styles = StyleSheet.create({})