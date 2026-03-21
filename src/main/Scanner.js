import { StyleSheet, View, Text, Button, Alert, ScrollView, Pressable } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { Camera, CameraView } from 'expo-camera';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import gs from '../util/GlobalStyles';
import * as Icon from "../util/Icon";


function Scanner({books, setBooks, setPageType}) {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);
    const scanRef = useRef(false);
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
        if (scanRef.current) {
            return;
        }

        setScanned(true);
        scanRef.current = true;
        
        if (books.filter((b) => b.isbn === data).length > 0) {
            Alert.alert("You already have that book.")
            setPageType("Library");
            return;
        }

        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/books/${data}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': 'Silas',
                'AuthToken': 'efad92fc-6161-4025-8f99-b414452b888f',
            }
        })
        .then(async resp => {
            if(resp.ok) {
                const newBook = await resp.json();
                const newBooks = [...books, newBook];
                await AsyncStorage.setItem('books', JSON.stringify(newBooks));
                setBooks(newBooks);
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
            <Pressable onPress={() => {
                setPageType("Library");
                }}>
                <Text style={[ gs.header, styles.back]}>
                    <Icon.Close />
                </Text>
            </Pressable>
            <View style={styles.scannerContainer}>
                {scanned === false && (<View style={styles.cameraContainer}>
                        <CameraView
                        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                        barcodeScannerSettings={{
                            barcodeTypes: ['ean13'],
                        }}
                        style={styles.camera}
                        active={!scanned}/> 
                    </View> )}
                <Text style={[ gs.text, gs.header]}>Scan the barcode on the back of your book</Text>
            </View>
        </View>);
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        justifyContent: 'flex-start',
        gap: hp('2%'),
        //alignItems: 'center',
        //padding:50,
    },
    scannerContainer: {
        alignItems: 'center',
        gap: hp('2%'),
    },
    camera: {
        width: "100%",
        height: "100%",
        //flex: 1,
        //borderWidth: 2,
        //borderColor: 'white',
        //borderRadius:10,
    },
    cameraContainer: {
        width: wp('80%'),
        height: hp('50%'),
        alignSelf: 'center',
    }
});

export default Scanner;
