import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  FlatList,
  Dimensions,
} from 'react-native'
import React, { useCallback } from 'react'
import SearchBar from '@/components/SearchBar'
import { useRouter } from 'expo-router'
import useFetch from '@/services/useFetch'
import { fetchPopularMovies } from '@/services/api'
import MovieCard from '@/components/movieCard'
import TrendingCard from '@/components/trendingCard'
import { getTrendingMovie } from '@/services/appwrite'

const screenWidth = Dimensions.get('window').width
const numColumns = 3
const margin = 20  
const cardSpacing = 20 
const cardWidth = (screenWidth - margin * 2 - cardSpacing * (numColumns - 1)) / numColumns

const Index = () => {
  const router = useRouter()

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch( getTrendingMovie)

  const fetchLatestMovies = useCallback(() => fetchPopularMovies({ query: '' }), [])

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(fetchLatestMovies)

  return (
    <View style={{ flex: 1, backgroundColor: '#121212' }}>
      <Image
        source={require('@/assets/images/bg.png')}
        style={{ position: 'absolute', width: '100%', zIndex: 0 }}
      />

      <ScrollView
        style={{ flex: 1, paddingHorizontal: margin }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: '100%', paddingBottom: 10 }}
      >
        <Image
          source={require('@/assets/icons/logo.png')}
          style={{
            width: 48,
            height: 40,
            marginTop: 80,
            marginBottom: 20,
            alignSelf: 'center',
          }}
        />

        {moviesLoading || trendingLoading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            style={{ marginTop: 40, alignItems: 'center' }}
          />
        ) : moviesError || trendingError ? (
          <Text style={{ color: 'red' }}>Error: {moviesError?.message || trendingError?.message}</Text>
        ) : (
          <View style={{ flex: 1, marginTop: 20 }}>
            <SearchBar
              onPress={() => router.push('/search')}
              placeholder="Search for a movie"
            />

            {trendingMovies && (
              <View style={{marginTop:40}}>
                <Text style={{fontSize:24,fontWeight:'bold',color:'#ffffff',marginBottom:12}}>Trending Movies</Text>
              </View>
            )}

            <>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{width:16}}/>}
                style-={{marginBottom:16,marginTop:12}}
                data={trendingMovies}
                renderItem={({ item,index }) => (
                  <TrendingCard movie={item} index={index}/>
                )}
                keyExtractor={(item) => item.movie_id.toString()}
              />

              <Text
                style={{
                  fontSize: 24,
                  fontWeight: 'bold',
                  marginTop: 20,
                  marginBottom: 12,
                  color: 'white',
                }}
              >
                Latest Movies
              </Text>

              <FlatList
                data={movies}
                renderItem={({ item }) => (
                  <MovieCard {...item} cardWidth={cardWidth} />
                )}
                keyExtractor={(item) => item.id.toString()}
                numColumns={numColumns}
                columnWrapperStyle={{
                  justifyContent: 'space-between',
                  marginBottom: 16,
                }}
                style={{ marginTop: 8 }}
                scrollEnabled={false}
              />
            </>
          </View>
        )}
      </ScrollView>
    </View>
  )
}

export default Index
