import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

const NinjaSpinner = () => {
    const spinValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const startAnimation = () => {
            spinValue.setValue(0);
            Animated.timing(spinValue, {
                toValue: 1,
                duration: 800,
                easing: Easing.linear,
                useNativeDriver: true,
            }).start(() => startAnimation());
        };

        startAnimation();
    }, [spinValue]);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.spinnerWrapper, { transform: [{ rotate: spin }] }]}>
                {/* <ImageBackground
                    source={require("@/assets/images/Shuriken-profile-btn.jpg")}
                    style={styles.image}
                    contentFit='contain'
                /> */}
            </Animated.View>
        </View>
    )
}

export default NinjaSpinner

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    spinnerWrapper: {
        width: 50,
        height: 50,
        borderRadius: 25,
        overflow: 'hidden',
    },
    image: {
        flex: 1,
        width: 50,
        height: 50,
    }
})