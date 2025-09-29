import React from 'react';
import { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import * as Keychain from "react-native-keychain";

const ServiceSummaryScreen = ({ navigation }) => {
    const [data, setData] = React.useState([]);
    const [filter, setFilter] = React.useState('all'); // 'all', 'open', or 'closed'

    const fetchData = async () => {
        try {
            const credentials = await Keychain.getGenericPassword();
            if (!credentials) {
                console.log("No credentials stored");
                return;
            }
            console.log("Credentials successfully loaded for user " + credentials["username"]);
            const response = await fetch('https://smarteasyopd.com/ExpertMobileApp/api/v1/service/getService',
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': '*/*',
                        Authorization: 'Bearer ' + credentials.password,
                    },
                }
            );
            const data = await response.json();
            if (data && Array.isArray(data)) {
                setData(data);
            } else {
                console.error("Invalid data format:", data);
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredData = data.filter(item => {
        if (filter === 'all') return true;
        if (filter === 'open') return !item.is_closed;
        if (filter === 'closed') return item.is_closed;
    });

    return (
        <View style={styles.container}>
            <View style={styles.filterContainer}>
                <TouchableOpacity
                    style={[styles.filterButton, filter === 'all' && styles.activeFilter]}
                    onPress={() => setFilter('all')}
                >
                    <Text style={styles.filterText}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filter === 'open' && styles.activeFilter]}
                    onPress={() => setFilter('open')}
                >
                    <Text style={styles.filterText}>Open</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterButton, filter === 'closed' && styles.activeFilter]}
                    onPress={() => setFilter('closed')}
                >
                    <Text style={styles.filterText}>Closed</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={[styles.serviceBox, { backgroundColor: '#428df5' }]} onPress={() => navigation.navigate('Services')}>
                <Text style={[styles.title, { color: '#fff' }]}>+ แจ้งซ่อม</Text>
            </TouchableOpacity>
            <FlatList
                data={filteredData}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => {
                    const [date, time] = item.date.split('T');
                    return (
                        <TouchableOpacity
                            style={[
                                styles.serviceBox1,
                                {
                                    borderLeftWidth: 5,
                                    borderLeftColor: item.is_closed ? '#4CAF50' : '#FF9800',
                                    marginBottom: 10,
                                    padding: 15,
                                    backgroundColor: '#fff',
                                    shadowColor: '#000',
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.2,
                                    shadowRadius: 3,
                                    elevation: 5,
                                }
                            ]}
                            onPress={() => navigation.navigate('ServiceChat', { id: item.id, isclosed: item.is_closed, date: item.date, details: item.details, anydesk: item.anydesk, tel: item.tel })}
                        >
                            <Text style={[styles.title, { fontSize: 16, color: '#333', marginBottom: 5 }]} numberOfLines={1}>
                                [{item.id}] {date}: {item.hos_name}
                            </Text>
                            <Text style={{ fontSize: 14, color: '#666', marginBottom: 5 }}>
                                {item.details}
                            </Text>
                            <Text style={{ fontSize: 14, color: '#666', marginBottom: 5 }} numberOfLines={1}>
                                Anydesk: {item.anydesk}
                            </Text>
                            <Text style={{ fontSize: 14, color: '#666', marginBottom: 5 }} numberOfLines={1}>
                                Tel: {item.tel}
                            </Text>
                            <View
                                style={{
                                    marginTop: 10,
                                    paddingVertical: 8,
                                    backgroundColor: item.is_closed ? '#4CAF50' : '#FF9800',
                                    borderRadius: 20,
                                    alignSelf: 'flex-start',
                                    paddingHorizontal: 15,
                                }}
                            >
                                <Text style={{ color: '#fff', fontWeight: 'bold', textAlign: 'center' }}>
                                    {item.is_closed ? 'Closed' : 'Open'}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    );
                }}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 10,
    },
    filterButton: {
        padding: 10,
        borderRadius: 5,
        backgroundColor: '#ddd',
    },
    activeFilter: {
        backgroundColor: '#428df5',
    },
    filterText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    serviceBox: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        marginHorizontal: 20,
        marginTop: 10,
        elevation: 3,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    serviceBox1: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        marginHorizontal: 20,
        marginTop: 10,
        elevation: 3,
        // justifyContent: 'center',
        // alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default ServiceSummaryScreen;