import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const index = () => {


	// Normal Function

	const printData1 = (x, b, i) => {
		console.log(x+b+i);
	}




	printData1(30, 20, 60) //Self calling

	printData1(70, 10, 5) //Self calling

	printData1(60, 90, 80) //Self calling

	printData1(80, 40, 66) //Self calling

	printData1(20, 20, 10) //Self calling





	return (
		<View>
			<Text>index</Text>
		</View>
	)
}

export default index

const styles = StyleSheet.create({})