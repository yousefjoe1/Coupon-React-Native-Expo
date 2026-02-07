import { couponsData } from '@/constants/home-mock-data';
import { colors } from '@/constants/my-theme';
import { CouponItem } from '@/types';
import { FontAwesome5 } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, FlatList, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
const CouponsSection = () => {
    const { t, i18n } = useTranslation();
    const router = useRouter();

    const copyToClipboard = async (code: string) => {
        await Clipboard.setStringAsync(code);
        // تنبيه بسيط للمستخدم (ممكن تبدله بـ Toast لاحقاً)
        Alert.alert('تم النسخ', `تم نسخ الكود ${code} بنجاح`);
    };

    const renderCouponCard = ({ item }: { item: CouponItem }) => (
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
    );

    return (
        <View style={styles.container}>
            {/* Header Section */}
            <View style={styles.header}>
                <Text style={styles.title}>Coupons</Text>
                <Pressable onPress={() => router.push('/(main)/all-coupons' as any)}>
                    <Text style={styles.seeMore}>
                        {t('seeMore')}
                    </Text>
                </Pressable>
            </View>

            {/* Grid Section */}
            <FlatList
                data={couponsData.slice(0, 2)} // عرض أول 4 فقط في الرئيسية
                renderItem={renderCouponCard}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.row}
                scrollEnabled={false} // لأن الصفحة الرئيسية غالباً داخل ScrollView كبير
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 15,
        marginTop: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    seeMore: {
        fontSize: 14,
        color: '#007AFF', // لون أزرق للرابط
        fontWeight: '600',
    },
    row: {
        justifyContent: 'space-between',
    },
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
});

export default CouponsSection;