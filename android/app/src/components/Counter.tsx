import React, { useState } from "react";
import { increment,decrement,increaseValue,decreaseValue,restart} from "../redux/counterSlice";
// import { useSelector } from "react-redux";
import { useSelector,useDispatch } from "react-redux";
import { View,Button ,Text,TextInput, TouchableOpacity} from "react-native";
import styles from "../../../../Styles";

const Counter=()=>{
    const [number,setNumber]=useState('')
    const count=useSelector((state)=>state.counter.value)
    const dispatch=useDispatch();
    const handleIncrease=()=>{
        const value=parseInt(number)
            if(!isNaN(value)){
                dispatch(increaseValue(value))
            }}

         const handleDecrease=()=>{
        const value=parseInt(number)
            if(!isNaN(value)){
                dispatch(decreaseValue(value))
            }}
      
    return(
        <View style={styles.mainContainer}>
            <View style={styles.textContainer}>
            <Text style={styles.countText}>Count:{count}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={()=>dispatch(increment())} style={styles.increaseButton}>
                    <Text style={styles.increaseText}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>dispatch(decrement())}style={styles.decreaseButton}>
                    <Text style={styles.increaseText}>-</Text>
                </TouchableOpacity>
                

            </View>
               <Text style={styles.counterText}> Enter the counter value</Text>
               <TextInput
               value={number}
               onChangeText={setNumber}
               placeholder="Enter Value"
               placeholderTextColor={'grey'}
               keyboardType="numeric"
               style={styles.textInput}
               />
           <View style={styles.nextButtonContainer}>
         <TouchableOpacity onPress={handleIncrease} style={styles.increasebybutton}>
                    <Text style={styles.increaseText}>Increase By {number}</Text>
                </TouchableOpacity><TouchableOpacity  onPress={handleDecrease} style={styles.decreasebybutton}>
                    <Text style={styles.increaseText}>Decrease By {number}</Text>
                </TouchableOpacity>
                </View>
            <View style={styles.resetButton}>
                    <TouchableOpacity  onPress={()=>dispatch(restart())} style={styles.decreasebybutton}>
                    <Text style={styles.increaseText}>Reset</Text>
                </TouchableOpacity>
                </View>


        </View>
    )
}
export default Counter