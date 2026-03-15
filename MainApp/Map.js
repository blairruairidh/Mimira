import { Text, View, StyleSheet, ActivityIndicator, TextBase } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import Slider from '@react-native-community/slider';
import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import gs from '../GlobalStyles';

export default function Map() {
	const [bookstores, setBookstores] = useState(null);
	const [roughLocation, setRoughLocation] = useState(null);
	const [disableRadiusChange, setDisableRadiusChange] = useState(false);
	const [location, setLocation] = useState(null);
	const [radius, setRadius] = useState(1000);
	const [isLoading, setIsLoading] = useState(false);

	// all in m
	const MAX_RADIUS = 5000;
	const MIN_RADIUS = 1000;
	const STEP_RADIUS = 1000;

    const OVERPASS_API_URL = 'https://overpass-api.de/api/interpreter';

	useEffect(() => {
		const getCurrentLoc = async () => {
			setIsLoading(true);

			let { status } = await Location.requestForegroundPermissionsAsync();

			if(status !== 'granted') {
				Alert.alert("Error", "Permission to access location was denied");
				return;
			}

			// So we can show the user the map before we update with current pos as it take so long
			let rough_loc = await Location.getLastKnownPositionAsync({});
			setRoughLocation(rough_loc);

			let loc = await Location.getCurrentPositionAsync({});

			let loc_coords = {
				latitude: loc.coords.latitude,
				longitude: loc.coords.longitude,
				latitudeDelta: 0.0922, 
				longitudeDelta: 0.0421 
			};

			setLocation(loc_coords);
		}

		getCurrentLoc();
	}, []);

	useEffect(() => {
		// Use overpass turbo for this stuff as it's terrible
		const fetchBookstores = async (latitude, longitude, radius) => {
			setIsLoading(true);
			setDisableRadiusChange(true);

			const query = `
				[out:json][timeout:10];
				(
					node["shop"="books"](around:${radius}, ${latitude}, ${longitude});
				);
				out body;
			`;

			const response = await fetch(OVERPASS_API_URL, {
				method: 'POST',
				// Why does only this work, i'm crine
				body: new URLSearchParams({ data: query }).toString()
			});

			if(!response.ok) {
				Alert.alert("Error", "An error occurred whilst getting nearby bookstores");
				setIsLoading(false);
				setDisableRadiusChange(false);
				return [];
			}

			const data = await response.json();
			setBookstores(data.elements);

			setDisableRadiusChange(false);
			setIsLoading(false);
		};
		
		if(location) {
			//                       lat       long                radius (m)
			fetchBookstores(location.latitude, location.longitude, radius);
			// Once get turn each element to marker at lat long, use callout to display info when marker clicked
			// Also have other info, talk about what to show, although no images
			// Also can make polygons or circle underneath where map called to do overlay radius
			// Might want to turn lat long into address as well
			setDisableRadiusChange(false);
		}
	}, [radius, location]);

	return (
		<View style={styles.container}>

			{roughLocation && (
				<>
                    <View style={styles.map_slider}>
                        <Text style={[gs.header, gs.bold, { textAlign: 'center', fontSize: 18 }]}>{Math.round(radius/1000)}km</Text>

                        <Slider 
                            minimumTrackTintColor='#7e86ef' 
                            thumbTintColor='#7e86ef' 
                            maximumTrackTintColor='#FFF'
                            maximumValue={MAX_RADIUS} 
                            minimumValue={MIN_RADIUS} 
                            step={STEP_RADIUS} 
                            value={radius} 
                            onSlidingComplete={(val) => {if(radius !== val) { setRadius(val); setDisableRadiusChange(true); }}} 
                            disabled={disableRadiusChange} 
                        />
                    </View>

					<MapView showsUserLocation={true} style={styles.map} region={location} initialRegion={{ latitude: roughLocation.coords.latitude, longitude: roughLocation.coords.longitude, latitudeDelta: 0.0922, longitudeDelta: 0.0421 }} >
						{!isLoading && location && bookstores && (
							<>
								<Circle center={{ latitude: location.latitude, longitude: location.longitude }} radius={radius} strokeColor="#8C80FFAA" strokeWidth={2} fillColor='#8C80FF77' />

								{bookstores.map(store => {
									return(
										<Marker key={store.id} title={store.tags.name} coordinate={{ latitude: store.lat, longitude: store.lon }} />
									);
								})}
							</>
						)}
					</MapView>
				</>
			)}

			{isLoading && (
				<View style={styles.loading}>
					<ActivityIndicator hidesWhenStopped={true} size="large" color='#000' />
				</View>
			)}

		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	map: {
		flex: 1,
	},
	map_slider: {
		paddingVertical: 10
	},
	loading: {
		position: 'absolute',
		left: 0,
		right: 0,
		top: 0,
		bottom: 0,
		alignItems: 'center',
		justifyContent: 'center'
	}
});