import { StyleSheet } from "react-native";
import { TextInput } from "react-native/types_generated/index";
const styles=StyleSheet.create({
mainContainer:{
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
},
textContainer:{
backgroundColor: '#e3124d',  // pink
  padding: 20,
  margin: 20,
  borderRadius: 20,
  alignItems: 'center',       // centers horizontally
  justifyContent: 'center',   // centers vertically
  height: 100, 
  width:'90%',
  marginTop:100


},
 countText: {
 fontSize: 28,
  fontWeight: 'bold',
  color: 'white',
    marginBottom: 20,
  },
  
   buttonContainer: {
    flexDirection: "row",
  },
  increaseButton:{
    backgroundColor:'#e3124d',
    height:50,
    width:50,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:100,
    marginRight:100

  },
  decreaseButton:{
     backgroundColor:'#e3124d',
    height:50,
    width:50,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:100,
  },
  counterText:{
    marginTop:40,
    fontStyle:'italic',
    fontSize:20,
    fontWeight:'bold'
  },
  nextButtonContainer:{
    flexDirection:'row',
    marginTop:20
  },
  increasebybutton:{
    backgroundColor:'#e3124d',
   borderRadius:10,
   height:50,
   width:150,
   marginRight:20,
    alignItems:'center',
    justifyContent:'center',
  },
  decreasebybutton:{
    backgroundColor:'#e3124d',
   borderRadius:10,
   height:50,
   width:150,
    alignItems:'center',
    justifyContent:'center',
  },
  resetButton:{
    marginTop:30
  },

  textInput:{
    backgroundColor:'#f1e5e8ff',
    borderColor:'#e3124d',
    borderWidth:1,
    borderRadius:10,
    width:220
  },
  increaseText:{
    fontSize:20,
    fontWeight:'bold',
    color:'white'
  }
})
export default styles;