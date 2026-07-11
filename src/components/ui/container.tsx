import React from 'react'
import { View } from "react-native";

interface ContainerProps {
    children: React.ReactNode
}

export const Container = ({children}: ContainerProps) => {
    return(
        <View style={{
            backgroundColor: "#fff",
            padding: 5,
            margin: 5,
            borderRadius: 8,
            elevation: 5,
            shadowColor: "#000",
            shadowOpacity: 0.9,
            shadowRadius: 10,
        }}>
            {children}
        </View>
    )
}