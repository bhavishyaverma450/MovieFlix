import { View, Text, ImageBackground, Image } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'

const TabIcon = ({ focused , icon, title}:any) => {
  if(focused){
    return(<ImageBackground
        source={require('@/assets/images/highlight.png')} 
        style={{flex:1,width:'100%',flexDirection:'row',minWidth:112,minHeight:64,marginTop:16,justifyContent:'center',alignItems:'center',borderRadius:1154,overflow:'hidden'}}> 
          <Image source={icon} style={{ tintColor: '#151312', width: 24, height: 24 }} />
          <Text style={{color:'#6b7280',fontSize:16,fontWeight:'600',marginLeft:8}}>{title}</Text>
      </ImageBackground>
    )
  }else{
    return(
      <View style={{width:'100%',height:'100%',justifyContent:'center',alignItems:'center',marginTop:20,borderRadius:9999}}>
        <Image source={icon} style={{ tintColor: '#A8B5DB', width: 24, height: 24 }} />
      </View>
    )
  }  
}

const _layout = () => {
  return (
    <Tabs 
      screenOptions={{
        tabBarShowLabel:false,
        tabBarItemStyle:{
          width:'100%',
          height:'100%',
          justifyContent:'center',
          alignItems:'center'
        },
        tabBarStyle:{
          backgroundColor:'#0f0D23',
          borderRadius:50,
          marginHorizontal:15,
          marginBottom: 26,
          height: 53,
          position: 'absolute',
          overflow:'hidden',
          borderWidth:1,
          borderColor:'#0f0D23',
        }
      }}
    >
        <Tabs.Screen 
          name='index' 
          options={{
            title:'Home',
            headerShown:false,
            tabBarIcon: ({focused}) => (
              <TabIcon 
                focused={focused}
                icon={require('@/assets/icons/home.png')}
                title='Home'
              />
            ),
          }}
        />
        <Tabs.Screen 
          name='search' 
          options={{
            title:'Search',
            headerShown:false,
            tabBarIcon: ({focused}) => (
              <TabIcon 
                focused={focused}
                icon={require('@/assets/icons/search.png')}
                title='Search'
              />
            ),
          }}
        />
        <Tabs.Screen 
          name='saved' 
          options={{
            title:'Saved',
            headerShown:false,
            tabBarIcon: ({focused}) => (
              <TabIcon 
                focused={focused}
                icon={require('@/assets/icons/save.png')}
                title='Save'
              />
            ),
          }}
        />
        <Tabs.Screen 
          name='profile' 
          options={{
            title:'Profile',
            headerShown:false,
            tabBarIcon: ({focused}) => (
              <TabIcon 
                focused={focused}
                icon={require('@/assets/icons/person.png')}
                title='Profile'
              />
            ),
          }}
        />
    </Tabs>
  )
}

export default _layout