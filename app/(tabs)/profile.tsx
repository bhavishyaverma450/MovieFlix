import { StyleSheet, Text, View,Image} from 'react-native'
import React from 'react'

const profile = () => {
  return (
    <View style={{backgroundColor:'#121212',flex:1,paddingHorizontal:40}}>
      <View style={{flex:1, justifyContent:'center',alignItems:'center', flexDirection:'column',gap:20}}>
        <Image source={require('@/assets/icons/person.png')} style={{height:40,width:40,tintColor:'#Fff'}}/>
        <Text style={{color:'#6B7280',fontSize:16,}}>Profile</Text>
      </View>
    </View>
  )
}

export default profile

const styles = StyleSheet.create({})