import { View, TextInput, Image, StyleSheet } from 'react-native';
import React from 'react';

interface Props{
    placeholder: string;
    onPress?: () => void;
    value?: string;
    onChangeText?: (text:string) => void;
}

const SearchBar = ({ placeholder, onPress, value,onChangeText}: Props) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/icons/search.png')}
        style={styles.icon}
        resizeMode='contain'
        tintColor='#ab8bff'
      />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        value={value}
        style={styles.input}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2e37',
    borderRadius: 9999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 4,
  },
  icon: {
    height: 20,
    width: 20,
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
});
