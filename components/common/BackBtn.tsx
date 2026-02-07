import { colors } from '@/constants/my-theme'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

const BackBtn = () => {
    const router = useRouter()
    return (
        <TouchableOpacity
            onPress={() => router.back()}
        >
            <Text>
                <Ionicons name="arrow-back-circle-outline" size={44} color={colors.primaryDark} />
            </Text>
        </TouchableOpacity>
    )
}

export default BackBtn

const styles = StyleSheet.create({})