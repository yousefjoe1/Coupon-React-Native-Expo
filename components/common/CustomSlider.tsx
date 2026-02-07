import { sliderData } from '@/constants/home-mock-data';
import { SliderItem } from '@/types';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';

const { width } = Dimensions.get('window');

const CustomSlider = () => {
    const router = useRouter();

    const handlePress = (item: SliderItem) => {
        if (item.type === 'internal') {
            // التنقل داخل التطبيق باستخدام Expo Router
            router.push(item.link as any);
        } else {
            // فتح رابط خارجي (موقع أو تطبيق آخر)
            Linking.openURL(item.link).catch((err) => console.error("Couldn't load page", err));
        }
    };

    return (
        <View style={styles.container}>
            <Carousel
                loop
                width={width}
                height={width / 2}
                autoPlay={true}
                data={sliderData}
                scrollAnimationDuration={1000}
                renderItem={({ item }) => (
                    <Pressable onPress={() => handlePress(item as SliderItem)} style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <View style={styles.textContainer}>
                            <Text style={styles.title}>{item.title}</Text>
                        </View>
                    </Pressable>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginTop: 10 },
    card: {
        flex: 1,
        marginHorizontal: 10,
        borderRadius: 15,
        overflow: 'hidden',
        backgroundColor: '#fff',
        elevation: 5, // للاندرويد
        shadowColor: '#000', // للايفون
    },
    image: { width: '100%', height: '100%', resizeMode: 'cover' },
    textContainer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: 10,
    },
    title: { color: '#fff', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

export default CustomSlider;