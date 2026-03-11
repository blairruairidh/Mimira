import { StyleSheet, View, Text, Button, Alert, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { Camera, CameraView } from 'expo-camera';
function Scanner() {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);
    const [book, setBook] = useState(null);
    const [temp, setTemp] = useState(0);

    useEffect(() => {
        const getCameraPermissions = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            setHasPermission(status === 'granted');
        };

        getCameraPermissions();
    }, []);

    const handleBarcodeScanned = async ({ type, data }) => {
        setScanned(true);
        // setTemp(temp+1);
        try {
            // const response = await fetch(`https://openlibrary.org/isbn/${data}.json`);
            const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=isbn:${data}`);
            // const response = await fetch(``);
            const json = await response.json();
            setBook(json);
        } catch (error) {
            Alert.alert("Woops","Failed to fetch");
        }
    };

    if (hasPermission === null) {
        return <Text>Requesting for camera permission</Text>;
    }
    if (hasPermission === false) {
        return <Text>No access to camera</Text>;
    }

    return (
        <View style={styles.container}>
            {scanned === false && (<CameraView
                onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                barcodeScannerSettings={{
                    barcodeTypes: ['ean13'],
                }}
                style={styles.camera}
            /> )}
            {book && (
                <ScrollView>
                    {/* <Text>{temp}</Text> */}
                    <Text>Result:</Text>
                    <Text>{JSON.stringify(book, null, 2)}</Text>
                </ScrollView>
            )}
            {scanned && (
                <Button title={"Tap to Scan Again"} onPress={() => {
                    setScanned(false);
                    setBook(null);
                }} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        padding:50,
    },
    camera: {
        width:'80%',
        height:'50%',
        alignSelf:'center',
        aspectRatio: 1,
        borderWidth: 2,
        borderColor: 'white',
        borderRadius:10,
    },
});

export default Scanner;
