import { Container } from "@/components/ui/container";
import { Image } from "expo-image";
import { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

const userAgentValue = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36';
interface Character{
    name:string,
    classCharacter:string,
    imgPath:string,
}


const classData = [
    { label: 'Пожиратель', value: 'Пожиратель' },
    { label: 'Плут', value: 'Плут' },
    { label: 'Волшебник', value: 'Волшебник' },
    { label: 'Воин', value: 'Воин' },
];

const CLASS_POWER_MAP: Record<string, number> = {
    'Пожиратель': 3000,
    'Плут': 2500,
    'Волшебник': 5000,
    'Воин': 4000,
};

const initialCharacters: Character[] = [
    {
        name: 'Тед',
        classCharacter: 'Пожиратель',
        imgPath: 'https://i.pinimg.com/736x/cc/b9/15/ccb915a848988fbb24afee001332b2c9.jpg',
    },
    {
        name: 'Тод',
        classCharacter: 'Плут',
        imgPath: 'https://i.pinimg.com/736x/ea/6a/86/ea6a86dd028c4379eeec1a86402545da.jpg',
    },
    {
        name: 'Том',
        classCharacter: 'Волшебник',
        imgPath: 'https://i.pinimg.com/1200x/d4/cc/99/d4cc99ad0dabe5a75f120e3841503b99.jpg',
    },
    {
        name: 'Тем',
        classCharacter: 'Воин',
        imgPath: 'https://i.pinimg.com/1200x/f8/1a/f6/f81af6032aae91c4104aa4a052592298.jpg',
    },
];



const CharacterItem = ({ character }: { character: Character }) => {
    return (
        <View style={styles.characterContainer}>
            <Image 
                style={styles.image}
                source={{
                    uri: character.imgPath,
                    headers: {
                        'User-Agent': userAgentValue,
                    }
                }} 
            />
            <View style={styles.characterTextContainer}>
                <View style={styles.characteristicsContainer}>
                    <Text style={styles.characterText}>Имя: </Text>
                    <Text style={styles.characteristic}>{character.name}</Text>
                </View>
                <View style={styles.characteristicsContainer}>
                    <Text style={styles.characterText}>Класс:  </Text>
                    <Text style={styles.characteristic}>{character.classCharacter}</Text>
                </View>
                <View style={styles.characteristicsContainer}>
                    <Text style={styles.characterText}>Мощь: </Text>
                    <Text style={styles.characteristic}>{CLASS_POWER_MAP[character.classCharacter]}</Text>
                </View>
            </View>
        </View>
    );
};

const CharacterCreateBlock = ({ onAdd }: { onAdd: (character:Character) => void }) => {
    const [name, setName] = useState('');
    const [classCharacter, setClassCharacter] = useState('');
    const [imgPath, setImgPath] = useState('');

    const handleCreate = () => {
        const newCharacter: Character = {
            name: name,
            classCharacter: classCharacter,
            imgPath: imgPath
        };

        onAdd(newCharacter);
        setName("");
        setClassCharacter("");
        setImgPath("");
    }
    
    return (
        <View style={styles.container}>
            <TextInput 
            placeholder="Введите имя персонажа"
            value={name}
            onChangeText={setName}
            />
            <Dropdown 
                data={classData}
                labelField="label"
                valueField="value"
                placeholder="Выберите класс"
                value={classCharacter}
                onChange={item => setClassCharacter(item)}
            />
            <TextInput 
            placeholder="Ссылка на изображение"
            value={imgPath}
            onChangeText={setImgPath}
            />
            <Button title="Добавить персонажа" onPress={handleCreate} />
        </View>
    )   
}


const CharactersList = () => {
    const [characters, setCharacters] = useState<Character[]>(initialCharacters);

    const handleAddCharacter = (newCharacter: Character) => {
        setCharacters(prev => [newCharacter, ...prev]);
    }

    return (
        <ScrollView contentContainerStyle={styles.wrap}>
            <CharacterCreateBlock onAdd={handleAddCharacter}/>
            {characters.map(character => (
                <CharacterItem
                        key={character.name}
                        character={character} />
            ))}
        </ScrollView>
    )
}

export default CharactersList;

const styles = StyleSheet.create({
    wrap:{
        gap: 5,
        marginHorizontal: 10,
    },
    container:{
        backgroundColor: "#fff",
        padding: 5,
        margin: 5,
        borderRadius: 8,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.9,
        shadowRadius: 10,
    },
    characterContainer: {
        backgroundColor: "#fff",
        padding: 5,
        margin: 5,
        borderRadius: 8,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.9,
        shadowRadius: 10,
        flexDirection: 'row',
        gap: 20,
        alignItems: 'center',
        borderWidth: 0.6,
    },
    characterTextContainer:{
        gap: 20,
    },
    image: {
        width: 120,
        height: 120,
        borderRadius: 8,
    },
    characteristicsContainer: {
        flexDirection: 'row',
    },
    characterText: {
        fontSize: 16,
    },
    characteristic: {
        fontSize: 16,
        fontWeight: '600',
    },
});