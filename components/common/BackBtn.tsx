import { useRouter } from 'expo-router'
import React from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'

const BackBtn = () => {
    const router = useRouter()
    return (
        <TouchableOpacity onPress={() => router.back()}
            style={{
                backgroundColor: 'white', 'width': 60, height: 60, borderRadius: 50,
                justifyContent: 'center', alignItems: 'center', overflow: 'hidden'
            }}
        >
            {/* <ImageBackground
                source={require("@/assets/images/back-btn-2.jpg")}
                style={{
                    flex: 1, width: '100%', height: '100%', borderRadius: 50, justifyContent: 'center', alignItems: 'center'
                    , transform: [{ rotate: '-90deg' }]
                }}
                resizeMode='stretch'
            >
            </ImageBackground> */}
        </TouchableOpacity>
    )
}

export default BackBtn

const styles = StyleSheet.create({})