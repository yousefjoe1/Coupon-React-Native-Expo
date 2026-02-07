import { couponsData } from '@/constants/home-mock-data';
import { colors } from '@/constants/my-theme';
import { couponeItem } from '@/features/Home/Coupones/CouponeItem';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
const CouponsSection = () => {
    const { t, i18n } = useTranslation();
    const router = useRouter();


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
                data={couponsData}
                renderItem={couponeItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                scrollEnabled={false}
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
        fontSize: 17,
        color: colors.primary, // لون أزرق للرابط
        fontWeight: '600',
    },
});

export default CouponsSection;