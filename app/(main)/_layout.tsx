import CustomHeader from '@/components/common/CustomHeader';
import { colors } from '@/constants/my-theme';
import { Ionicons } from '@expo/vector-icons'; // مكتبة الأيقونات
import Feather from '@expo/vector-icons/Feather';
import { Tabs, useRouter } from 'expo-router';
import { Text, TouchableOpacity } from 'react-native';


export default function TabLayout() {
    const router = useRouter();
    return (
        <>
            <CustomHeader />
            <TouchableOpacity
                onPress={() => router.back()}
            >
                <Text>
                    <Ionicons name="arrow-back-circle-outline" size={44} color={colors.primaryDark} />
                </Text>
            </TouchableOpacity>
            <Tabs screenOptions={{ tabBarActiveTintColor: colors.primary, headerShown: false }}>

                <Tabs.Screen
                    name="Home"
                    options={{
                        title: 'Home',
                        tabBarIcon: ({ color }) => <Feather name="home" size={24} color={color} />,
                    }}
                />
                <Tabs.Screen
                    name="search"
                    options={{
                        title: 'Search',
                        tabBarIcon: ({ color }) => <Ionicons name="search" size={28} color={color} />,
                    }}
                />

                <Tabs.Screen
                    name="Favorites"
                    options={{
                        title: 'Favorites',
                        tabBarIcon: ({ color }) => <Ionicons name="heart" size={28} color={color} />,
                    }}
                />
            </Tabs>
        </>
    );
}