import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Icon from '../../util/Icon';
import gs from '../../util/GlobalStyles';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { Dropdown } from 'react-native-element-dropdown';
import { useState } from 'react';


export default function FilterPage({filter, setFilters, setSort, sort, setPageType, sortDirection, setSortDirection}){

    const sortData = [
        {label:"Default", value:"Default"},
        {label:"Title", value:"Title"},
        {label:"Author", value:"Author"}
    ]

    const statusData = [
        {label:"All", value:"all"},
        {label:"Owned", value:"owned"},
        {label:"To Read", value:"to read"},
        {label:"Reading", value:"reading"},
        {label:"Read", value:"read"}
    ]

    const [localSort, setLocalSort] = useState(sort);

    const [localSortDirection, setLocalSortDirection] = useState(sortDirection);

    const [localStatus, setLocalStatus] = useState(filter);

    return(
        <View style={styles.container}>
            <View style={styles.controls}>
                <Pressable onPress={() => {
                    setPageType("Library");
                    }}>
                    <Text style={[gs.header, styles.back]}>
                        <Icon.Close />
                    </Text>
                </Pressable>
                
                <View style={styles.controlButtons}>
                    <Pressable onPress={() => {
                    setSort("Default");
                    setSortDirection("Asc");
                    setFilters("all");
                    setPageType("Library");
                    }}>
                        <Text style={[gs.header, gs.accent,styles.apply]}>
                            Clear
                        </Text>
                    </Pressable>

                    <Pressable onPress={() => {
                        setSort(localSort);
                        setSortDirection(localSortDirection);
                        setFilters(localStatus);
                        setPageType("Library");
                        }}>
                        <Text style={[gs.header, gs.accent,styles.apply]}>
                            Apply
                        </Text>
                    </Pressable>
                </View>
                
            </View>

            <View>

                <Text style={[gs.header, styles.label]}>Sort:</Text>
                <View style={styles.sort} >
                    <Dropdown style={[styles.dropdown, gs.input]} containerStyle={[gs.card, styles.dropdownContainer]} activeColor='#2E3440' itemTextStyle={gs.header} placeholderStyle={gs.subtitle} selectedTextStyle={gs.subtitle} 
                    data={sortData} placeholder={localSort} value={localSort} onChange={(item) => {
                        setLocalSort(item.value);
                    }} maxHeight={hp("20%")} labelField="label" valueField="value"
                    />

                    <View style={styles.toggles}>
                        <Pressable onPress={() => setLocalSortDirection("Asc")} style={[styles.toggleButton, localSortDirection === "Asc" ? styles.activeToggle : gs.card]} >
                            <Text style={gs.header}>Ascending</Text>
                        </Pressable>

                        <Pressable onPress={() => setLocalSortDirection("Desc")} style={[styles.toggleButton, localSortDirection === "Desc" ? styles.activeToggle : gs.card]}>
                            <Text style={gs.header}>Descending</Text>
                        </Pressable>
                    </View>

                </View>

            </View>

            <View>
                <Text style={[gs.header, styles.label]}>Filter:</Text>
                <Dropdown style={[styles.dropdown, gs.input]} containerStyle={[gs.card, styles.dropdownContainer]} activeColor='#2E3440' itemTextStyle={gs.header} placeholderStyle={gs.subtitle} selectedTextStyle={gs.subtitle} 
                    data={statusData} placeholder={statusData.map( (s) => s.value === localStatus )[0].label} value={localStatus} onChange={(item) => {
                        setLocalStatus(item.value);
                    }} maxHeight={hp("20%")} labelField="label" valueField="value"
                />
            </View>

        </View>
    )
}

const styles = StyleSheet.create({
    apply:{
        padding:wp("2%"),
        borderRadius:hp("1%"),
    },
    controls:{
        flexDirection:"row",
        justifyContent:"space-between",
    },
    container:{
        padding:wp("2%"),
        gap:hp("2%"),
        flexWrap:"wrap"
    },
    dropdown:{
        height:hp("4%"),
        borderRadius:hp("1%"),
        width:wp("40%"),
        padding:wp("2%"),
    },
    dropdownContainer:{
        borderColor:"none",
        borderRadius:hp("1%"),
    },
    label:{
        fontSize:hp("3%"),
        marginBottom:hp("1%")
    },
    toggleButton: {
        padding: wp("2%"),
        borderRadius: hp("1%"),
    },
    activeToggle: {
        backgroundColor: "#7A5C9E",
    },
    toggles: {
        flexDirection: "row",
        gap: wp("1%"),
    },
    sort:{
        flexDirection:"row",
        justifyContent:"space-between",
    },
    controlButtons:{
        flexDirection:"row",
        gap:wp("2%")
    }
})