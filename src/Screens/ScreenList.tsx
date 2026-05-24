import { SectionList, View, Text,StyleSheet } from "react-native";
import { dataMotos } from "../mocks/data";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

type Moto = {
  id: string
  brand: string
  model: string
  year: number
  category: string
}

type Section = {
  title: string
  data: Moto[]
}

const helper = ():Section[] => {
    const categories = [...new Set(dataMotos.map(moto => moto.category))];

    let result: Section[] = [];

    for(let i = 0; i < categories.length; i++){
      
             result.push({
                title: categories[i],
                 data: dataMotos.filter(moto => moto.category === categories[i])
             })

         
    }

    return result;
} 

export default function ScreenList(){

    return(
        <SafeAreaView>
            <SectionList  style={styles.container}
                sections={helper()}
                renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.subTitle}>{item.model}</Text>
                    <Text style={styles.subTitle}>{item.year}</Text>
                </View>    
                )}
                renderSectionHeader={({ section }) => (
                    <Text style={styles.title}>{section.title}</Text>
                )}
            />

        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
title:{
    fontWeight:"bold",
    color:"#FF2626",
    paddingVertical:10,
    fontSize:18

},
card:{
    borderStyle:"solid",
    borderWidth:1,
    padding:10,
    width:"auto",
    marginVertical:5,
    borderRadius:5,
    backgroundColor:'#1E1E1E', 
    borderColor:"#2E2E2E",
},

container:{
    padding:20,
     backgroundColor: '#111111', 
},

subTitle:{
    color:'#FFFFFF',
}
})
