import {React} from "react"
import { StyleSheet, Text, SafeAreaView, Button, Alert, Image, TouchableWithoutFeedback, View, Platform, StatusBar, useWindowDimensions } from 'react-native';
import { useDeviceOrientation } from "@react-native-community/hooks";
import WelcomeScreen from "./components/Welcome";
import ViewScreen from "./components/ViewScreen";
const handlePress = () => {
  console.log("Text is pressed")
}
export default function App() { 
  const orientation = useDeviceOrientation()
  console.log("App Executed")
  console.log(Platform.OS )
  // console.log(useDeviceOrientation())
  // console.log(useWindowDimensions())
  // console.log(useDimensions())
  console.log(useWindowDimensions())
  console.log(orientation)
  return (
      // {/* <WelcomeScreen /> */}
      <ViewScreen />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'dodgerblue',
    // alignItems: 'center',
    // justifyContent: 'center',
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
});
