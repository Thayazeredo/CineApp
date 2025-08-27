import { StyleSheet } from "react-native";


export const LoginStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
      },
    text: {
      marginBottom: 70,
    },
    snoopyapp: {
      fontWeight: "bold",
      fontSize: 40,
      color: "#fff"
    },
    title: {
      fontSize: 50,
      
      color: "#fff",
      marginBottom: 30,
    },
    input: {
      width: 300,
      borderWidth: 1,
     borderColor:"#fff",
      fontSize: 16,
      paddingVertical: 8,
      marginBottom: 20,
      color: "#fff",
    },
    button: {
      backgroundColor: "#0088ff",
      paddingVertical: 12,
      paddingHorizontal: 32,
      borderRadius: 8,
      marginTop: 10,
    },
    buttonText: {
      color: "#000",
      fontWeight: "bold",
      fontSize: 16,
      textAlign: "center",
    },
  });