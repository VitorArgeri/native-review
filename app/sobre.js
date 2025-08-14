import { View, Text, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Sobre() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>ℹ️ Sobre</Text>
            <Link href="/
            " asChild>
                <Button title="Ir para Página Inicial" />
            </Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
    },
})