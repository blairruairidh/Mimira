import { StyleSheet, View, Text, Button, Alert, ScrollView, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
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
        
        if (books !== null && books.filter((b) => b.isbn === data).length > 0) {
            Alert.alert("You already have that book.")
            setPageType("Library");
            return;
        }
        const user = await AsyncStorage.multiGet(["Username","AuthToken"]);
        fetch(`https://devweb2025.cis.strath.ac.uk/cgb23164-nodejs/api/books/${data}`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'User': user[0][1],
                'AuthToken': user[1][1],
            }
        })
        .then(async resp => {
            if(resp.ok) {
                const newBook = await resp.json();
                newBook.book.status = "owned";
                let newBooks = [];
                if(books === null){
                    newBooks = [newBook.book];
                } else{
                    newBooks = [...books,newBook.book];
                }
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
            setScanned(false);
            scanRef.current = false;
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

                {scanned === true && (
                    <Text>Processing your scanned book please wait.</Text>
                )}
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
