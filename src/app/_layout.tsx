import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                // Цвет активной вкладки и иконки (используем ваш бордовый цвет)
                tabBarActiveTintColor: '#3d1324',
                // Цвет неактивной вкладки
                tabBarInactiveTintColor: 'gray',
                // Стили для всей панели вкладок (можно настроить фон)
                tabBarStyle: {
                    backgroundColor: '#fff',
                    borderTopWidth: 0.5,
                    borderTopColor: '#e0e0e0',
                },
                // Стили для заголовка вверху экрана (Header)
                headerStyle: {
                    backgroundColor: '#fff',
                },
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Tabs.Screen
                name="lists"
                options={{
                    title: 'Списки',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons 
                            name={focused ? "list" : "list-outline"} 
                            size={24} 
                            color={color} 
                        />
                    ),
                }}
            />
        </Tabs>
    );
}