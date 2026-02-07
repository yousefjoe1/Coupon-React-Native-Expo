import BackBtn from '@/components/common/BackBtn'
import { colors } from '@/constants/my-theme'
import React, { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Login from './Login'
import Register from './Register'

const Welcome = () => {

    const [formType, setFormType] = useState<'register' | 'login'>('register')


    return (
        <View style={{ flex: 1, padding: 10 }}>

            <BackBtn />

            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 20, marginHorizontal: 20 }}>

                <TouchableOpacity
                    onPress={() => setFormType('register')}
                    style={{
                        padding: 10,
                        backgroundColor: formType === 'register' ? colors.green : colors.white,
                        borderRadius: 20,
                        marginTop: 20,
                        width: '50%',
                        alignItems: 'center'
                    }}>
                    <Text
                        style={{
                            color: formType === 'register' ? colors.white : colors.green,
                            fontSize: 18,
                            fontWeight: 'bold',

                        }}
                    >Register</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setFormType('login')}
                    style={{
                        padding: 10,
                        backgroundColor: formType === 'login' ? colors.green : colors.white,
                        borderRadius: 20,
                        marginTop: 20,
                        width: '50%',
                        alignItems: 'center'
                    }}>
                    <Text
                        style={{
                            color: formType === 'login' ? colors.white : colors.green,
                            fontSize: 18,
                            fontWeight: 'bold',

                        }}
                    >Login</Text>
                </TouchableOpacity>


            </View>

            {
                formType === 'login' ? <Login /> : <Register />
            }

        </View>
    )
}

export default Welcome

const styles = StyleSheet.create({})