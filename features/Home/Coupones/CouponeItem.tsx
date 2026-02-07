import { colors } from '@/constants/my-theme';
import { CouponItem } from '@/types';
import { FontAwesome5 } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const couponeItem = ({ item }: { item: CouponItem }) => {

    const copyToClipboard = async (code: string) => {
        await Clipboard.setStringAsync(code);
        Alert.alert('تم النسخ', `تم نسخ الكود ${code} بنجاح`);
    };

    return (
        <View style={styles.card}>
            {/* <Image source={{ uri: item.logo }} style={styles.logo} /> */}
            <Text style={styles.storeName}>{item.storeName}</Text>
            <Text style={styles.discount}>{item.discount}</Text>

            <TouchableOpacity
                style={styles.codeContainer}
                onPress={() => copyToClipboard(item.code)}
            >
                <Text style={styles.codeText}>{item.code}</Text>
                <FontAwesome5 name="copy" size={14} color="#555" style={styles.copyIcon} />
            </TouchableOpacity>
            <Text style={styles.expiryDate}>Expires: {item.expiryDate}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        width: '48%', // تقريباً نصف العرض
        borderRadius: 12,
        marginBottom: 15,
        padding: 15,
        alignItems: 'center',
        // Shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    logo: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginBottom: 10,
        resizeMode: 'contain',
    },
    storeName: {
        fontSize: 19,
        fontWeight: 'bold',
        color: '#444',
    },
    discount: {
        fontSize: 16,
        color: '#28a745', // لون أخضر للخصم
        fontWeight: '700',
        marginVertical: 5,
    },
    codeContainer: {
        backgroundColor: '#F0F9FF', // لون خلفية هاديء مائل للأزرق
        // borderStyle: 'dashed',
        // borderWidth: 1.5,
        borderColor: colors.primary, // لون براند
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        marginVertical: 8,
        flexDirection: 'row',    // عشان النص والأيقونة يبقوا جنب بعض
        justifyContent: 'center', // توسيط المحتوى
        alignItems: 'center',
        gap: 8,                  // مسافة بين النص والأيقونة
    },
    codeText: {
        fontSize: 15,
        fontWeight: 'bold',
        color: colors.primary,
        letterSpacing: 1.2,      // بيدي شكل أشيك لكود الخصم
    },
    copyIcon: {
        marginLeft: 4,
    },
    expiryDate: {
        fontSize: 14,
        color: '#999',
    },
})