import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CustomHeader = () => {
    const { i18n, t } = useTranslation();

    const toggleLanguage = async () => {
        try {
            const newLang = i18n.language === 'ar' ? 'en' : 'ar';
            const isRTL = newLang === 'ar';

            // 1. تغيير اللغة برمجياً
            await i18n.changeLanguage(newLang);

            // 2. تحديث إعدادات الاتجاه
            I18nManager.allowRTL(isRTL);
            I18nManager.forceRTL(isRTL);

        } catch (error) {
            console.error("Language Toggle Error:", error);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {/* أيقونة السلة */}
                <TouchableOpacity onPress={() => console.log('Cart Pressed')}>
                    <View>
                        <Ionicons name="cart-outline" size={28} color="#333" />
                        <View style={styles.badge}><Text style={styles.badgeText}>3</Text></View>
                    </View>
                </TouchableOpacity>

                {/* عنوان الصفحة أو اللوجو */}
                <Text style={styles.logoText}>MyOffers</Text>

                {/* زر تغيير اللغة */}
                <TouchableOpacity onPress={toggleLanguage} style={styles.langButton}>
                    <Text style={styles.langText}>{i18n.language === 'ar' ? 'EN' : 'عربي'}</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { backgroundColor: '#fff' },
    container: {
        height: 60,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    logoText: { fontSize: 20, fontWeight: 'bold', color: '#2f95dc' },
    langButton: { padding: 5, borderRadius: 5, backgroundColor: '#f0f0f0' },
    langText: { fontWeight: 'bold', fontSize: 12 },
    badge: {
        position: 'absolute', right: -5, top: -5, backgroundColor: 'red',
        borderRadius: 10, width: 18, height: 18, justifyContent: 'center', alignItems: 'center'
    },
    badgeText: { color: '#white', fontSize: 10, fontWeight: 'bold' }
});

export default CustomHeader;