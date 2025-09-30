import { Dimensions, View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import MaskedView from '@react-native-masked-view/masked-view'


const screenWidth = Dimensions.get('window').width;
const numColumns = 3;
const cardMargin = 6;
const cardWidth = (screenWidth - cardMargin *(numColumns+1))/ numColumns;

const trendingCard = ({movie:{movie_id,title,poster_url},index}: TrendingCardProps) => {
  return (
    <Link href={`/movies/${movie_id}`} asChild>
        <TouchableOpacity activeOpacity={0.8} style={{width:128,position:'relative',paddingLeft:20}}>
            <Image 
                source={{uri: poster_url}}
                style={{
                        width:'100%',
                        height:cardWidth * 1.4,
                        borderRadius: 8,
                        backgroundColor:'#1a1a1a'
                    }}
                resizeMode='cover'
            />
            <View style={{position:'absolute',bottom:36,left:15,paddingHorizontal:8,paddingVertical:4,borderRadius:9999}}>
                <MaskedView 
                    maskElement={
                        <Text 
                            style={{
                                fontWeight:'bold',
                                fontSize:46,
                                color:'#ffffff'
                            }}>{index+1}</Text>
                }
            >
                    <Image 
                        source={require('@/assets/images/rankingGradient.png')}
                        style={{width:56,height:56}}
                        resizeMode='cover'    
                    />
                </MaskedView>
            </View>
            <Text style={{
                    color:'#ffffff',
                    fontWeight:'600',
                    fontSize:14,
                }}
                numberOfLines={2}>{title}</Text>
        </TouchableOpacity>
    </Link>
  )
}

export default trendingCard