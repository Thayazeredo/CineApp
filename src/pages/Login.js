import React from "react";

import { View, TextInput, TouchableOpacity, Text, Image } from "react-native";

import { useNavigation } from "@react-navigation/native";

import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { LoginStyles } from "../styles/LoginStyles";



const Stack = createNativeStackNavigator();
  
export default function Login() {
  const navigation = useNavigation();
  return (
    
    <View style={LoginStyles.container}>
        
    <View style={LoginStyles.Image}>
      <Image source={require("../assets/images/prime.png")}
      style={{ height: 300, width: 300}} />
       
    </View>

    <View style={LoginStyles.visao}>
        <TextInput
          style={LoginStyles.input}
          placeholder="Digite seu Email"
          placeholderTextColor="#fff"
          inputMode="email"
          autoCapitalize="none"
        />
      </View>

      <View style={LoginStyles.visao}>
        <TextInput
          style={LoginStyles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#fff"
          secureTextEntry={true}
          inputMode="text"
          autoCapitalize="none"
        />
      </View>

      <TouchableOpacity
        style={LoginStyles.button}
        onPress={() => {
          navigation.navigate("Filmes");
        }}
      >
        <Text style={LoginStyles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      </View>

    

);
}