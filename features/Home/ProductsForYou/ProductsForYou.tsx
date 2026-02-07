import { recommendedProducts } from '@/constants/home-mock-data';
import { colors } from '@/constants/my-theme';
import { Product } from '@/types';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ProductsSection = () => {
    const { t } = useTranslation();

    const renderItem = ({ item }: { item: Product }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => Linking.openURL(item.link)}
            activeOpacity={0.9}
        >
            <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.productImage} resizeMode="contain" />
                <View style={styles.storeBadge}>
                    <Text style={styles.storeBadgeText}>{item.storeName}</Text>
                </View>
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                <View style={styles.priceRow}>
                    <Text style={styles.priceText}>{item.price}</Text>
                    <TouchableOpacity style={styles.buyButton}>
                        <Feather name="external-link" size={14} color={colors.white} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{t('productsForYou') || 'منتجات مختارة لك'}</Text>
                <TouchableOpacity>
                    <Text style={styles.seeMore}>{t('seeMore') || 'عرض الكل'}</Text>
                </TouchableOpacity>
            </View>
            <FlatList
                data={recommendedProducts}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                numColumns={2} // عشان يظهر منتجين في الصف
                scrollEnabled={false} // لأننا غالباً هنحطه جوه ScrollView كبيرة في الصفحة
                columnWrapperStyle={styles.row}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        // paddingHorizontal: 16,
        marginBottom: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    seeMore: {
        fontSize: 17,
        color: colors.primary, // لون أزرق للرابط
        fontWeight: '600',
    },
    container: {
        padding: 16,
        backgroundColor: colors.neutral50,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: colors.neutral900,
        marginBottom: 16,
        textAlign: 'left',
    },
    row: {
        justifyContent: 'space-between',
    },
    card: {
        backgroundColor: colors.white,
        width: '48%',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: colors.neutral200,
        // Shadow للأندرويد والـ iOS
        elevation: 2,
        shadowColor: colors.neutral400,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    imageContainer: {
        width: '100%',
        height: 150,
        backgroundColor: colors.white,
        padding: 12,
        position: 'relative',
    },
    productImage: {
        width: '100%',
        height: '100%',
    },
    storeBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: colors.primaryLight,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    storeBadgeText: {
        fontSize: 13,
        fontWeight: 'bold',
        color: colors.primaryDark,
    },
    infoContainer: {
        padding: 12,
        backgroundColor: colors.white,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.neutral800,
        height: 40, // عشان نوحد الطول حتى لو الاسم قصير
        marginBottom: 8,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 4,
    },
    priceText: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.primary,
    },
    buyButton: {
        backgroundColor: colors.primary,
        padding: 6,
        borderRadius: 8,
    }
});

export default ProductsSection;