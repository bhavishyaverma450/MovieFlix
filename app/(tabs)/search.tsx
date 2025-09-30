import { View, FlatList, Dimensions, ActivityIndicator, Image, Text } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import MovieCard from '@/components/movieCard'
import SearchBar from '@/components/SearchBar'
import { fetchPopularMovies } from '@/services/api'
import useFetch from '@/services/useFetch'
import { updateSearchCount } from '@/services/appwrite'

const screenWidth = Dimensions.get('window').width
const numColumns = 3
const horizontalPadding = 20
const cardSpacing = 20

const cardWidth = (screenWidth - horizontalPadding * 2 - cardSpacing * (numColumns - 1)) / numColumns

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const fetchLatestMovies = useCallback(() => fetchPopularMovies({ query: searchQuery.trim()}), [searchQuery])

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
    refetch: loadMovies,
    reset,
  } = useFetch(fetchLatestMovies)

  useEffect(()=>{
    const timeoutId = setTimeout(async() =>{
      if(searchQuery.trim()){
        await loadMovies();
      
      }else{
        reset();
      }
    },500)

    return () => clearTimeout(timeoutId)
  },[searchQuery])

  useEffect(() => {
    if(movies?.length > 0 && movies?.[0]){
      updateSearchCount(searchQuery,movies[0])
    }
  },[movies])

  return (
    <View style={{ flex: 1, backgroundColor: '#121212' }}>
      <Image
        source={require('@/assets/images/bg.png')}
        style={{ position: 'absolute', width: '100%', zIndex: 0 }}
        resizeMode="cover"
      />

      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        renderItem={({ item }) => <MovieCard {...item} cardWidth={cardWidth} />}
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingTop: 100,
          paddingBottom: 100,
        }}
        columnWrapperStyle={{
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View style={{marginTop:10,paddingHorizontal:20,justifyContent:'center',alignItems:'center'}}>
              <Text style={{alignItems:'center',color:'#6B7280'}}>{searchQuery.trim() ? 'No movies found!':'Recomended movies'}</Text>
            </View>
            // {/* here we can give the recomended movies flatlist in horzintal and vertical to see the recomended movie*/}
          ): null
        }
        ListHeaderComponent={
          <>
            <View style={{ alignItems: 'center',marginTop:-2, marginBottom: 20 }}>
              <Image
                source={require('@/assets/icons/logo.png')}
                style={{ width: 48, height: 40 ,marginTop:-15,marginBottom:20}}
              />
            </View>

            <View style={{ marginBottom: 20 }}>
              <SearchBar
                placeholder="Search movies..."
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>

            {moviesLoading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                style={{ marginBottom: 20 }}
              />
            )}

            {moviesError && (
              <Text style={{ color: 'red', marginBottom: 10 }}>
                Error: {moviesError.message}
              </Text>
            )}

            {
              !moviesLoading && !moviesError && searchQuery.trim() && movies?.length > 0 && (
                <Text style={{
                  fontSize: 24,
                  color: 'white',
                  fontWeight: 'bold',
                  marginBottom: 16
                }}>
                  Search Results for <Text style={{ color: 'blue' }}>{searchQuery}</Text>
                </Text>
              )
            }
          </>
        }
      />
    </View>
  )
}

export default Search
