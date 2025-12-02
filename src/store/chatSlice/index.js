import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from 'uuid';
import { marked } from "marked";

const initData = {
    data: [],
}

const ChatSlice = createSlice ({
    name: 'chat',
    initialState: initData,
    reducers: {
        addChat: (state) => {
            state.data.push({
                id: uuidv4(),
                title: 'Chat',
                messages: []
            })
        },
        removeChat: (state, action) => {
            state.data = state.data.filter((chat) => chat.id !== action.payload)
        },
        addMessage: (state, action) => {
            const {idChat, userMess, botMess} = action.payload

            const chat = state.data.find((chat) => chat.id === idChat)
            if(chat) {
                const messageFormat = marked.parse(botMess)
                const newMessage = [
                    ...chat.messages,
                    {
                        id: uuidv4(), text: userMess, isBot: false
                    },
                    {
                        id: uuidv4(), text: messageFormat, isBot: true
                    }
                ]
                chat.messages = newMessage
                state.data = [...state.data]
            }
        }
    }
})

export const { addChat, removeChat, addMessage } = ChatSlice.actions

export default ChatSlice.reducer