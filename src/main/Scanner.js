import { StyleSheet, View, Text, Button, Alert, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { Camera, CameraView } from 'expo-camera';
function Scanner({books, setBooks, setPageType}) {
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
        
        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/reviews/i/${book.isbn}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': 'Silas',
                'AuthToken': 'efad92fc-6161-4025-8f99-b414452b888f',
            },
            body: JSON.stringify({
                'seen':seenPosts,
            })
        })
        .then(async resp => {
            if(resp.ok) {
                const data = await resp.json();
                
                setBook(data);
                setBooks(...books, book);
                await AsyncStorage.setItem('books', JSON.stringify(books));
            } 
            
            else {
                Alert.alert("Error", resp.message);
                console.log(resp.status);
                console.log(resp);
            }
        })
        .finally(() => {
            setPageType("Library");
        });
    } 
    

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
