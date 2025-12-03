import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList } from 'react-native';

export default function App() {
  const profiles = [
  {
    id: '1',
    name: 'Shamim Hossain',
    email: 'shamimhossain@gmail.com',
    mobile: '01614745747',
    photo: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: '2',
    name: 'Rahim Mia',
    email: 'rahim@example.com',
    mobile: '01755500011',
    photo: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: '3',
    name: 'Karim Uddin',
    email: 'karim@example.com',
    mobile: '01844400022',
    photo: 'https://i.pravatar.cc/150?img=3',
  },
  {
    id: '4',
    name: 'Hasan Ali',
    email: 'hasan@example.com',
    mobile: '01955884422',
    photo: 'https://i.pravatar.cc/150?img=4',
  },
  {
    id: '5',
    name: 'Rafiq Rahman',
    email: 'rafiq@example.com',
    mobile: '01788990055',
    photo: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: '6',
    name: 'Jamil Khan',
    email: 'jamil@example.com',
    mobile: '01944770011',
    photo: 'https://i.pravatar.cc/150?img=6',
  },
  {
    id: '7',
    name: 'Anis Chowdhury',
    email: 'anis@example.com',
    mobile: '01844770033',
    photo: 'https://i.pravatar.cc/150?img=7',
  },
  {
    id: '8',
    name: 'Belal Ahmed',
    email: 'belal@example.com',
    mobile: '01755221005',
    photo: 'https://i.pravatar.cc/150?img=8',
  },
  {
    id: '9',
    name: 'Sohag Miah',
    email: 'sohag@example.com',
    mobile: '01966223344',
    photo: 'https://i.pravatar.cc/150?img=9',
  },
  {
    id: '10',
    name: 'Jubair Hasan',
    email: 'jubair@example.com',
    mobile: '01755566778',
    photo: 'https://i.pravatar.cc/150?img=10',
  },
  {
    id: '11',
    name: 'Mahmudul Haque',
    email: 'mahmud@example.com',
    mobile: '01611445533',
    photo: 'https://i.pravatar.cc/150?img=11',
  },
  {
    id: '12',
    name: 'Aminul Islam',
    email: 'aminul@example.com',
    mobile: '01588443322',
    photo: 'https://i.pravatar.cc/150?img=12',
  },
  {
    id: '13',
    name: 'Nafis Rahman',
    email: 'nafis@example.com',
    mobile: '01766221155',
    photo: 'https://i.pravatar.cc/150?img=13',
  },
  {
    id: '14',
    name: 'Tareq Mahmud',
    email: 'tareq@example.com',
    mobile: '01922114455',
    photo: 'https://i.pravatar.cc/150?img=14',
  },
  {
    id: '15',
    name: 'Sakib Al Hasan',
    email: 'sakib@example.com',
    mobile: '01855112266',
    photo: 'https://i.pravatar.cc/150?img=15',
  },
  {
    id: '16',
    name: 'Ridoy Islam',
    email: 'ridoy@example.com',
    mobile: '01744115522',
    photo: 'https://i.pravatar.cc/150?img=16',
  },
  {
    id: '17',
    name: 'Ashik Mahmud',
    email: 'ashik@example.com',
    mobile: '01988552211',
    photo: 'https://i.pravatar.cc/150?img=17',
  },
  {
    id: '18',
    name: 'Mamun Hossain',
    email: 'mamun@example.com',
    mobile: '01688993322',
    photo: 'https://i.pravatar.cc/150?img=18',
  },
  {
    id: '19',
    name: 'Farhan Ahmed',
    email: 'farhan@example.com',
    mobile: '01877710022',
    photo: 'https://i.pravatar.cc/150?img=19',
  },
  {
    id: '20',
    name: 'Saiful Islam',
    email: 'saiful@example.com',
    mobile: '01788994455',
    photo: 'https://i.pravatar.cc/150?img=20',
  },
];


  return (
    <View style={styles.container}>
      <FlatList
       data={profiles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ justifyContent:"space-evenly" }}
        numColumns={2}

        renderItem={({ item }) => (
         <View style={styles.card}>
            <Image source={{ uri: item.photo }} style={styles.avatar} />

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.email}>{item.email}</Text>
            <Text style={styles.mobile}>{item.mobile}</Text>

            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>View Profile</Text>
            </TouchableOpacity>
          </View>
        ) }
      />
    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
   flex: 1,
    backgroundColor: '#dadada',
    paddingVertical: 10,
  },

card: {
    width: '45%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },

 avatar: {
    width: 70,
    height: 70,
    borderRadius: 50,
    marginBottom: 10,
  },


  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
  },

  email: {
    fontSize: 14,
    color: '#666',
  },
  mobile: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#4a90e2',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
