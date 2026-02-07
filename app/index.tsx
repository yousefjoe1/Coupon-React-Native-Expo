import { colors } from '@/constants/my-theme';
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FirstPage = () => {
    const router = useRouter()
    return (
        <SafeAreaView style={styles.container}>
            {/* <Explore /> */}
            <TouchableOpacity

                onPress={() => router.push('/(main)/Home')}>
                <Text>
                    Explore
                </Text>
            </TouchableOpacity>
            {/* <Register /> */}

        </SafeAreaView>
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
    },
});
