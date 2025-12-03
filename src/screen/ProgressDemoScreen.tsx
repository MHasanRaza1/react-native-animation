import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, SafeAreaView } from 'react-native';
import CircularProgress from '../components/CircularProgress';

const ProgressDemoScreen = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Simulate progress update
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    return 0;
                }
                return prev + 10;
            });
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Circular Progress Demo</Text>
            <View style={styles.demoContainer}>
                <CircularProgress progress={progress} size={250} strokeWidth={20} />
            </View>
            <View style={styles.controls}>
                <Button title="Reset" onPress={() => setProgress(0)} />
                <Button title="Set to 75%" onPress={() => setProgress(75)} />
                <Button title="Set to 100%" onPress={() => setProgress(100)} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 40,
        color: '#333',
    },
    demoContainer: {
        marginBottom: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 20,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingHorizontal: 20,
    },
});

export default ProgressDemoScreen;
