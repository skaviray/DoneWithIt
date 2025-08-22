import { StyleSheet, Image, View, SafeAreaView, Platform, StatusBar } from "react-native"
import colors from "./config/colors"
export default function ViewScreen() {
  return (
    <SafeAreaView style={styles.container}>
    <View style={styles.logo}/>
    <Image resizeMode="contain" style={styles.image} source={require("../assets/chair.jpg")}/>
    <View style={styles.logout}/>
    </SafeAreaView>
  )
}


const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.black,
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
        
    },
    image: {
        flex: 1,
        height: "100%",
        width: "100%",
        position: "absolute",
        top: 40
    },
    logo: {
        backgroundColor: colors.primary, 
        width: "50",
        height: "50",
        position: "absolute",
        top: 40,
        left: 30
    },
    logout: {
        backgroundColor: colors.secondary, 
        width: "50",
        height: "50",
        position: "absolute",
        top: 40,
        right: 30
    }
})