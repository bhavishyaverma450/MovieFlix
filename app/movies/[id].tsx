import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import useFetch from '@/services/useFetch';
import { fetchMovieDetails, fetchMovieCredits } from '@/services/api';

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface MovieCredits {
  id: number;
  cast: CastMember[];
  crew: any[];
}

const Divider = () => (
  <View style={{ height: 1, backgroundColor: '#333333', marginVertical: 24, width: '100%' }} />
);

const MovieInfo = ({ label, value }: { label: string; value?: string | number | null; }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={{ color: '#E5E7EB', fontWeight: 'bold', fontSize: 16 }}>{label}</Text>
    <Text style={{ color: '#F3F4F6', marginTop: 4, fontSize: 14 }}>{value || 'N/A'}</Text>
  </View>
);

const MovieDetail = () => {
  const { id } = useLocalSearchParams();

  const { data: movie, loading: movieLoading } = useFetch(() => fetchMovieDetails(id as string));
  const { data: credits, loading: creditsLoading } = useFetch<MovieCredits>(() => fetchMovieCredits(id as string));

  const cast = credits?.cast || [];

  if (movieLoading || creditsLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' }}>
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }
  return (
    <View style={{ backgroundColor: '#121212', flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <View>
          <Image
            source={{ uri: `https://images.tmdb.org/t/p/w500${movie?.poster_path}` }}
            style={{ width: '100%', height: 550 }}
            resizeMode="stretch"
          />
        </View>

        <View style={{ padding: 20 }}>
          <View style={{ alignItems: 'flex-start' }}>
            <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 32, marginBottom: 8 }}>
              {movie?.title}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Text style={{ fontSize: 14, color: '#E5E7EB' }}>
                {movie?.release_date?.split('-')[0]}
              </Text>
              <Text style={{ fontSize: 14, color: '#E5E7EB' }}>{movie?.runtime}m</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: '#1E1E1E',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                gap: 8,
                marginTop: 16,
              }}>
              <Image source={require('@/assets/icons/star.png')} style={{ width: 16, height: 16 }} />
              <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>
                {Math.round(movie?.vote_average)}/10
              </Text>
              <Text style={{ color: '#E5E7EB', fontSize: 14 }}>({movie?.vote_count} votes)</Text>
            </View>
          </View>

          <Divider />
          <MovieInfo label="Overview" value={movie?.overview} />
          <Divider />
          <MovieInfo
            label="Genres"
            value={movie?.genres?.map((g) => g.name).join(' - ') || 'N/A'}
          />

          <Divider />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <MovieInfo
              label="Budget"
              value={
                movie?.budget === 0 ? 'N/A' : `$${(movie?.budget / 1_000_000).toFixed(2)} million`
              }
            />
            <MovieInfo
              label="Revenue"
              value={
                movie?.revenue === 0 ? 'N/A' : `$${(movie?.revenue / 1_000_000).toFixed(2)} million`
              }
            />
          </View>

          <Divider />
          {!creditsLoading && cast.length > 0 && (
            <>
              <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 20, marginBottom: 16 }}>Top Billed Cast</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {cast.slice(0, 10).map((actor,index) => (
                  <View key={`${actor.id}_${index}`} style={{ marginRight: 16, width: 100, alignItems: 'center' }}>
                    <Image
                      source={{ uri: `https://images.tmdb.org/t/p/w200${actor.profile_path}` }}
                      style={{ width: 100, height: 150, borderRadius: 8 }}
                    />
                    <Text style={{ color: '#F3F4F6', fontWeight: 'bold', marginTop: 8, textAlign: 'center' }} numberOfLines={2}>
                      {actor.name}
                    </Text>
                    <Text style={{ color: '#E5E7EB', fontSize: 12, marginTop: 4, textAlign: 'center' }} numberOfLines={2}>
                      {actor.character}
                    </Text>
                  </View>
                ))}
              </ScrollView>
              <Divider />
            </>
          )}

          <MovieInfo
            label="Production Companies"
            value={movie?.production_companies?.map((c) => c.name).join(' - ') || 'N/A'}
          />
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={() => router.back()}
        style={{
          position: 'absolute',
          bottom: 20,
          left: 0,
          right: 0,
          marginHorizontal: 20,
          borderRadius: 12,
          paddingVertical: 14,
          backgroundColor: '#7B5E9E',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
        }}>
        <Image
          source={require('@/assets/icons/arrow.png')}
          style={{ width: 20, height: 20, marginRight: 4, marginTop: 2, transform: [{ rotate: '180deg' }], tintColor: '#fff' }}
        />
        <Text style={{ color: '#ffffff', fontWeight: 'semibold', fontSize: 16 }}>Go back</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MovieDetail;