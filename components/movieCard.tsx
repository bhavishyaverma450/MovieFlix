import { View, Text, TouchableOpacity,Image, Dimensions } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'


type Props = Movie & {
    cardWidth: number;
};

const screenWidth = Dimensions.get('window').width;
const numColumns = 3;
const cardMargin = 6;
const cardWidth = (screenWidth - cardMargin *(numColumns+1))/ numColumns;

const movieCard = ({ id,poster_path,title,vote_average,release_date,popularity,cardWidth}:Props) => {
  return (
    <View style={{width:cardWidth,marginBottom:24}}>
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity activeOpacity={0.85}>
                <Image 
                    source={{
                        uri: poster_path 
                            ? `https://image.tmdb.org/t/p/w500${poster_path}`
                            : 'https://placeholder.co/600x400/1a1a1a/ffffff.png'
                    }}
                    style={{
                        width:'100%',
                        height:cardWidth * 1.4,
                        borderRadius: 8,
                        backgroundColor:'#1a1a1a'
                    }}
                    resizeMode='cover'
                />
                <Text
                    numberOfLines={1} 
                    style={{
                        color:'#ffffff',
                        fontWeight:'600',
                        fontSize:14,
                        marginTop:10
                    }}>{title}</Text>
                    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'flex-start',marginRight:4,gap:4}}>
                        <Image source={require('@/assets/icons/star.png')} style={{width:16,height:16}}/>
                        <Text style={{color:'white',fontSize:12,fontWeight:'bold',textTransform:'uppercase'}}>{Math.round(vote_average*10)/10}</Text>
                    </View>
                    <View style={{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:6,}}>
                        <Text style={{fontSize:12,color:'#9CA3AF',fontWeight:'500',marginTop:4}}>{release_date?.split('-')[0]}</Text>
                        <Text style={{fontSize:12,color:'#D1D5DB',fontWeight:'700'}}>Movie</Text>
                    </View>
            </TouchableOpacity>
        </Link>
    </View>
  )
}

export default movieCard