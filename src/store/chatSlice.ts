import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MessageStatus } from "../App";

interface Message {
  id: string;
  text: string;
  status: MessageStatus;
}
export type ChatState = {
  messages: Message[];
  isLoading: boolean;
  error: string;
};
const initialState: ChatState = {
  messages: [], // Реальный пустой массив
  isLoading: false, // Изначально мы ничего не загружаем
  error: "", // Ошибки пока нет
};
export const ChatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    createMessage(state, action: PayloadAction<Message>) {
      state.messages.push(action.payload);
    },
  },
});

export default ChatSlice.reducer;
