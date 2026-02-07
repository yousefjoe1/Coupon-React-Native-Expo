import { colors } from '@/constants/my-theme';
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const FirstPage = () => {
    const router = useRouter()
    return (
        <View style={styles.container}>
            <Image width={400} height={400} resizeMode='cover' source={{ uri: 'https://i.pinimg.com/736x/0e/13/90/0e139084dd142ad4f2243d09d170cbf4.jpg' }} style={styles.logo} />
            {/* <Explore /> */}

            <TouchableOpacity style={styles.button}
                onPress={() => router.push('/(main)/Home')}>
                <Text style={{ color: colors.white, fontSize: 19 }}>
                    Explore
                </Text>
                <FontAwesome name="wpexplorer" size={24} color={colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.button}
                onPress={() => router.push('/(auth)/welcome')}>
                <Text style={{ color: colors.white, fontSize: 19 }}>
                    Register/Login
                </Text>
                <MaterialCommunityIcons name="door-closed" size={24} color={colors.white} />
            </TouchableOpacity>
            {/* <Register /> */}

        </View>
    )
}

export default FirstPage

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.neutral500
    },
    logo: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
    },
    button: {
        padding: 12,
        backgroundColor: colors.primary,
        borderRadius: 40,
        margin: 12,
        width: 200,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 10
    }
});
