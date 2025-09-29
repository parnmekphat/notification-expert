import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';
import * as Keychain from "react-native-keychain";

const ServiceChat = ({ navigation, route }) => {
  const { id } = route.params || {};
  const { isclosed } = route.params || {};
  const { anydesk } = route.params || {};
  const { details } = route.params || {};
  const { tel } = route.params || {};
  const { date } = route.params || {};
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [myId, setMyId] = useState(0);

  useEffect(() => {
    navigation.setOptions({
      title: `Ticket ID: ${id}`, // Set the header title to show the id
    });
  }, [navigation, id]);
  

  // Get my id from keychain
  const fetchId = async () => {
    const credentials = await Keychain.getGenericPassword();
    if (!credentials) {
      console.log('No credentials stored in keychain');
      return;
    }
    const { password } = credentials;

    // Extract my id from jwt token
    const payload = password.split('.')[1];
    const decodedPayload = await JSON.parse(atob(payload));
    console.log('Decoded Payload:', decodedPayload);
    setMyId(decodedPayload.user.user_id); // my id
    console.log('My ID:', decodedPayload.user.user_id);
  };

  const getMessages = async () => {
    try {
      // Get JWT token from keychain
      const credentials = await Keychain.getGenericPassword();
      if (!credentials) {
        console.log('No credentials stored in keychain');
        return;
      }

      const { username, password } = credentials;

      const response = await fetch(`https://smarteasyopd.com/ExpertMobileApp/api/v1/chat/getChatHistory?service_id=${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + password,
          'Accept': 'application/json',
        },
      });
      const data = await response.json();
      // console.log(data);
      setMessages(data.reverse());
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchId();
    getMessages();
    console.log("ServiceChat ID:", id);
  }, []);

  const handleCloseTicket = async () => {
    navigation.navigate('Rate', { id: id });
  };

  // Fetch messages every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      getMessages();
    }, 5000);

    return () => clearInterval(interval); // Cleanup on component unmount
  }, []);

  const handleSend = () => {
    const sendMessage = async () => {
      try {
        // Check if the message is empty
        if (newMessage.trim() === '') {
          console.log('Message is empty');
          return;
        }

        // Check if the ticket is closed
        if (isclosed) {
          console.log('Ticket is closed, cannot send message');
          return;
        }

        // Get JWT token from keychain
        const credentials = await Keychain.getGenericPassword();
        if (!credentials) {
          console.log('No credentials stored in keychain');
          return;
        }

        const { username, password } = credentials;

        const response = await fetch('https://smarteasyopd.com/ExpertMobileApp/api/v1/chat/sendMessage', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + password,
            'Accept': 'application/json',
          },
          body: JSON.stringify({
            service_id: id,
            message: newMessage,
          }),
        });
        const data = await response.json();
        console.log(data);
        setNewMessage('');
      } catch (error) {
        console.error(error);
      }
    }
    sendMessage();
    getMessages();
  };

  const renderItem = ({ item }) => {
    const isSender = item.sender_id == myId; // Check if the message is sent by the current user
    return (
      <View style={[styles.messageContainer, isSender ? styles.right : styles.left]}>
        <Text style={styles.body}>{item.body}</Text>
        <Text style={styles.timestamp}>{new Date(item.created_at).toLocaleTimeString()}</Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.chat}
        ListHeaderComponent={
          <View style={{ padding: 10, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#ddd' }}>
            <Text><Text style={{ fontSize: 14, color: '#666', fontWeight: 'bold' }}>Status: </Text><Text style={{ fontSize: 14, color: '#666' }}>{isclosed ? 'Closed' : 'Open'}</Text></Text>
            <Text><Text style={{ fontSize: 14, color: '#666', fontWeight: 'bold' }}>Date: </Text><Text style={{ fontSize: 14, color: '#666' }}>{date ? date.split('T')[0] : '-'}</Text></Text>
            <Text><Text style={{ fontSize: 14, color: '#666', fontWeight: 'bold' }}>Details: </Text><Text style={{ fontSize: 14, color: '#666' }}>{details ? details : '-'}</Text></Text>
            <Text><Text style={{ fontSize: 14, color: '#666', fontWeight: 'bold' }}>Tel: </Text><Text style={{ fontSize: 14, color: '#666' }}>{tel ? tel : '-'}</Text></Text>
            <Text><Text style={{ fontSize: 14, color: '#666', fontWeight: 'bold' }}>Anydesk: </Text><Text style={{ fontSize: 14, color: '#666' }}>{anydesk ? anydesk : '-'}</Text></Text>
          </View>
        }
      />
  
      {!isclosed && (
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            value={newMessage}
            onChangeText={setNewMessage}
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.closeButton} onPress={handleCloseTicket}>
            <Text style={styles.sendText}>ปิด Ticket</Text>
          </TouchableOpacity>
        </View>
      )}
      {isclosed && (
        <View style={styles.inputContainer}>
          <Text style={{ color: '#666', fontStyle: 'italic', textAlign: 'center', flex: 1 }}>
            Ticket นี้ถูกปิดแล้ว
          </Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2f5',
  },
  chat: {
    padding: 10,
    paddingBottom: 80,
  },
  messageContainer: {
    maxWidth: '70%',
    marginVertical: 5,
    padding: 10,
    borderRadius: 10,
  },
  left: {
    backgroundColor: '#d1e7dd',
    alignSelf: 'flex-start',
  },
  right: {
    backgroundColor: '#f8d7da',
    alignSelf: 'flex-end',
  },
  body: {
    fontSize: 16,
    color: '#333',
  },
  timestamp: {
    fontSize: 10,
    color: '#666',
    marginTop: 5,
    textAlign: 'right',
  },
  inputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ddd',
  },
  input: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: '#007bff',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  closeButton: {
    marginLeft: 10,
    backgroundColor: '#dc3545',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
});

export default ServiceChat;
