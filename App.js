import React, { useEffect, useState } from 'react';
import {View, FlatList, StyleSheet, Text, StatusBar, Image} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import api from './api'

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];

const Item = ({title, imagem}) => (
  <View style={styles.item}>
    <Text style={styles.title}>{title}</Text>
    <Image style={styles.images}  source={{uri: imagem}} alt="imagem"/>
  </View>
);

export default function App() {

 const [products, setProucts] = useState([]);


  async function GetProducts() {
    try {
      const { data } = await api.get("/get-products");

      setProucts(data);

      console.log(data)
    } catch (error) {
      return alert(error);
    }
  }

  // async function getProfile(id) {
  //   try {
  //     // const { data } = await api.get("/get-products");

  //     localStorage.setItem("PROD-ID", id);

  //     // navigate("/profile");
  //   } catch (error) {
  //     return alert(error);
  //   }
  // }

  useEffect(() => {
    GetProducts();
  }, []);

  return (
       <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <FlatList
      horizontal={true}
        data={products}
        renderItem={({item}) => <Item imagem={item.image} title={item.name} />
      }
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);
              {/* <View >

                <Text  style={styles.texto} >{items.name}</Text>
              </View>
                <View>

                <Image style={styles.images} source={{uri: items.image}} alt="imagem"/>
                </View> */}
              {/* </View> */}
              
         
    // </View>
    // </View>
  
}



const styles = StyleSheet.create({
  // container: {
  //   flex: 1,
  //   backgroundColor: '#fff',
  //   alignItems: 'center',
  //   justifyContent: 'center',
   
  //   height: "auto"
  // },
   container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    height: 270,
    justifyContent: 'center',
    alignItems: 'center'

  },
  title: {
    fontSize: 25,
    marginTop: 25,
  },
  texto: {
     color: "blue",
    fontSize: 28,
    width: 300,
     alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    marginBottom: 10

  },
   images: {
    
    width: 120,
    height: 170,
    marginTop: 30,
    marginBottom: 30,


  }

});
