import { useState } from "react";
import { Container } from "@/components/ui/container";
import { View, Text, ScrollView, StyleSheet, SectionList, Image } from "react-native";
import { Dropdown } from 'react-native-element-dropdown';
import Checkbox from 'expo-checkbox';

interface Item {
    title: string;
    data: string[];
}

interface DropDownItem {
    label: string;
    value: string;
}

const ListScreen = () => {
    const [value, setValue] = useState<string | null>(null);
    const [isFocus, setIsFocus] = useState(false);
    const [checked, setChecked] = useState(false);

    const dropDownData: DropDownItem[] = [
        {
            label: 'item1',
            value: 'id1'
        },
        {
            label: 'item2',
            value: 'id2'
        },
        {
            label: 'item3',
            value: 'id3'
        }
    ];

    const data: Item[] = [
        {
            title: 'Category2',
            data: ['item1', 'item2', 'item3', 'item4']
        },
        {
            title: 'Category3',
            data: ['item1', 'item2', 'item3', 'item4']
        },
        {
            title: 'Category4',
            data: ['item1', 'item2', 'item3', 'item4']
        },
        {
            title: 'Category5',
            data: ['item1', 'item2', 'item3', 'item4']
        }
    ];

    return (
        <ScrollView>
            <Container>
                <Image 
                    source={{ 
                        uri: 'https://i.pinimg.com/736x/0b/87/71/0b8771f4c53c7f7089d696e6f2f8db05.jpg',
                        headers: {
                            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
                        }
                    }}
                    style={{ width: '100%', height: 200, borderRadius: 8, marginBottom: 10 }}
                />
                <Image 
                    source={require('../../assets/images/icon.png')} 
                    style={{ width: '100%', height: 200, borderRadius: 8 }}
                />
            </Container>

            
            <Container>
                <View style={{
                    flex: 1,
                    flexDirection: "row",
                    gap: 10
                }}>
                    <Checkbox 
                        value={checked} 
                        onValueChange={value => {
                            setChecked(value);
                            console.log("Checkbox: ", value);
                        }} 
                        color={checked ? "#722b48" : undefined} 
                    />
                    <Text style={styles.label}>I agree with Terms</Text>
                </View>
            </Container>


            <Container>
                <Text style={styles.label}>Select option:</Text>
                <Dropdown
                    style={[
                        styles.dropdown, 
                        isFocus && {
                            borderLeftColor: "#3d1324",
                            borderTopColor: "#3d1324",
                        }
                    ]}
                    placeholderStyle={styles.placeholderText}
                    selectedTextStyle={styles.selectedText}
                    placeholder={!isFocus ? "Select item" : "..."}
                    data={dropDownData}
                    labelField={"label"}
                    valueField={"value"}
                    value={value}
                    onFocus={() => setIsFocus(true)}
                    onBlur={() => setIsFocus(false)}
                    onChange={item => {
                        setValue(item.value);
                        setIsFocus(false);
                    }}
                />
            </Container>


            <Container>
                <SectionList
                    sections={data}
                    scrollEnabled={false}
                    renderItem={({ item }) => (
                        <View style={styles.itemRow}>
                            <Text style={styles.itemText}>{item}</Text>
                        </View>
                    )}
                    renderSectionHeader={({ section: { title } }) => (
                        <View style={styles.headerRow}>
                            <Text style={styles.headerText}>{title}</Text>
                        </View>
                    )}
                    keyExtractor={(item, index) => item + index}
                />
            </Container>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    dropdown: {
        height: 50,
        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderLeftColor: "#722b48",
        borderTopColor: "#722b48",
        borderRadius: 8,
        paddingHorizontal: 8,
        marginBottom: 10,
    },
    label: {
        fontSize: 14,
        marginBottom: 5,
        color: '#000',
    },
    placeholderText: {
        fontSize: 16,
        color: 'gray',
    },
    selectedText: {
        fontSize: 16,
        color: '#000',
    },
    headerRow: {
        paddingVertical: 10,
    },
    headerText: {
        fontWeight: 'bold',
        fontSize: 18,
    },
    itemRow: {
        paddingVertical: 15,
        paddingHorizontal: 10,
        marginBottom: 8,
        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderLeftColor: "#722b48",
        borderTopColor: "#722b48",
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    itemText: {
        fontSize: 16,
    }
});

export default ListScreen;