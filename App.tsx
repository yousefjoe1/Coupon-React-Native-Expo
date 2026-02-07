// App.tsx  or  any main component
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export default function App() {

    return (
        <ScrollView style={styles.container}>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f9f9f9',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },
    subtitle: {
        fontSize: 18,
        marginTop: 24,
        marginBottom: 8,
        fontWeight: '600',
    },
    connectionStatus: {
        alignItems: 'center',
        marginBottom: 16,
    },
    buttonContainer: {
        marginVertical: 16,
    },
    preview: {
        width: '100%',
        height: 300,
        borderRadius: 12,
        marginTop: 8,
        backgroundColor: '#eee',
    },
    info: {
        marginTop: 40,
        marginBottom: 20,
    },
});