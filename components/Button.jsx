import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const Button = (
    {
        children,
        backgroundColor ="#cccccc",
        width = 80,
        onPress,
    }
    ) => {
  return (
    <TouchableOpacity activeOpacity={0.6} onPress={onPress}>
    <View style={[styles.container, {backgroundColor, width}]}>
      <Text style={styles.text}>{children}</Text>
    </View>
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
    container:{
        width:80,
        height: 80,
        borderRadius: 40,
        backgroundColor:'gold',
        // paddingLeft: '23',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text:{
        fontSize: 40,
        fontWeight: '300',
    },
});




export default Button
