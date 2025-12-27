import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Home from '../components/Home'

const index = () => {
  return (
    <View style={styles.container}>
      <Home/>
    </View>
  )
}

export default index

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
    },

    text: {
        fontSize: '20',
        textAlign: 'center',
        margin: '10',
        color: 'white',
    }
})