import { colors } from '@/constants/my-theme';
import { FontAwesome5 } from '@expo/vector-icons';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';



const CustomHeader = () => {
    const { i18n, t } = useTranslation();

    const toggleLanguage = async () => {
        try {
            const newLang = i18n.language === 'ar' ? 'en' : 'ar';

            await i18n.changeLanguage(newLang);

        } catch (error) {
            console.error("Language Toggle Error:", error);
        }
    };

    return (
        <View style={styles.safeArea}>
            <View style={styles.container}>
                <TouchableOpacity onPress={toggleLanguage} style={styles.langButton}>
                    <Text style={styles.langText}>{i18n.language === 'ar' ? 'EN' : 'عربي'}</Text>
                </TouchableOpacity>

                <Text style={styles.logoText}>Coupons</Text>

                <TouchableOpacity onPress={() => console.log('Cart Pressed')}>
                    <View>
                        <FontAwesome5 name="user-cog" size={24} color="black" />
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    safeArea: { backgroundColor: '#fff' },
    container: {
        height: 70,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    logoText: { fontSize: 20, fontWeight: 'bold', color: colors.primary },
    langButton: { padding: 5, borderRadius: 5, backgroundColor: '#f0f0f0' },
    langText: { fontWeight: 'bold', fontSize: 12 },
    badge: {
        position: 'absolute', right: -5, top: -5, backgroundColor: 'red',
        borderRadius: 10, width: 18, height: 18, justifyContent: 'center', alignItems: 'center'
    },
    badgeText: { color: '#white', fontSize: 10, fontWeight: 'bold' }
});

export default CustomHeader;