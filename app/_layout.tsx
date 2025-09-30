import { StatusBar, StyleSheet,} from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

const RootLayout = () => {
  return (
    <>
      <StatusBar hidden={true}/>
      <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name='/(tabs)' />
        <Stack.Screen name='/movies/[id]'/>
      </Stack>
    </>
  )
}

export default RootLayout

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:'#121212',
  }
})