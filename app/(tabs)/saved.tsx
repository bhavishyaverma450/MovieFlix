import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'

const saved = () => {
  return (
    <View style={{backgroundColor:'#121212',flex:1,paddingHorizontal:40}}>
      <View style={{flex:1, justifyContent:'center',alignItems:'center', flexDirection:'column',gap:20}}>
        <Image source={require('@/assets/icons/save.png')} style={{height:40,width:40,tintColor:'#Fff'}}/>
        <Text style={{color:'#6B7280',fontSize:16,}}>Save</Text>
      </View>
    </View>
  )
}

export default saved

const styles = StyleSheet.create({})