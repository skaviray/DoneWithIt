// import React from 'react'
import { StyleSheet,View, Image, Text, ImageBackground } from 'react-native'

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
        <ImageBackground source={require('../assets/background.jpg') } style={styles.image} >
        <View style={styles.overlay}>
          <Image 
            source={require('../assets/logo-red.png')} 
            style={styles.logo} 
          />
          <Text style={styles.titleText}>Sell what you don’t need</Text>
        </View>
        </ImageBackground>
      <View style={{ backgroundColor: "orange", flex: 1 }}/>
      <View style={{ backgroundColor: "gold", flex: 1 }}/>
    </View>    
  )
}


const styles = StyleSheet.create({    
    image: {
        flex: 10, 
        // width: "100%",
        // height: "100%",
        justifyContent: "center",
        alignItems: "center"
    }, 
    container: {
      flex: 1,
      flexDirection: "column",
    },
    innerContainer: {
        flex: 1,
        flexDirection: "row"
    },
    logo: {
        width: "120", 
        height: "120"
    },
    title: {
        backgroundColor: "green", 
        width: "120", 
        height: "120"
    },
    titleText: {
        fontFamily: 'Cochin',
    },
    overlay: {
        alignItems: "center",
        justifyContent: "center",
    },
}
)