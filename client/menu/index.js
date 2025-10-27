import { StyleSheet, Text, View } from "react-native"
import Header from "@components/ui/Header"
export default function menu() {
  return (
    <View style={styles.container}>
      <Header />
        <Text>This page is comming soon ...</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        // backgroundColor:"yellow"
    }
})