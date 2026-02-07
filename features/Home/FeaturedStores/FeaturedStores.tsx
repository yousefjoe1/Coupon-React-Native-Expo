import { featuredStores } from '@/constants/home-mock-data';
import { colors } from '@/constants/my-theme';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const FeaturedStores = () => {
    const { t } = useTranslation();

    const openStore = (link: string) => {
        Linking.openURL(link).catch((err) => console.error("Couldn't load page", err));
    };

    return (
        <View style={styles.sectionContainer}>
            <View style={styles.header}>
                <Text style={styles.title}>{t('FeaturedStores') || 'متاجر مميزة'}</Text>
                <TouchableOpacity>
                    <Text style={styles.seeMore}>{t('seeMore') || 'عرض الكل'}</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={featuredStores}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.storeCard}
                        onPress={() => openStore(item.link)}
                    >
                        <View style={styles.imageWrapper}>
                            <Image source={{ uri: item.image }} style={styles.storeImage} resizeMode="cover" />
                        </View>
                        <Text style={styles.storeName} numberOfLines={1}>{item.name}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    sectionContainer: {
        marginVertical: 15,
        height: 150,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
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
    listContent: {
        paddingHorizontal: 10,
    },
    storeCard: {
        alignItems: 'center',
        marginHorizontal: 8,
        width: 80,
    },
    imageWrapper: {
        width: 70,
        height: 70,
        borderRadius: 35, // دائري
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        // ظل خفيف (Shadow)
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3, // للأندرويد
        borderWidth: 1,
        borderColor: '#f0f0f0',
        overflow: 'hidden',
    },
    storeImage: {
        width: `100%`,
        height: `100%`,
    },
    storeName: {
        marginTop: 8,
        fontSize: 13,
        color: '#555',
        fontWeight: '500',
        textAlign: 'center',
    },
});

export default FeaturedStores;