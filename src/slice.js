import {createSlice} from '@reduxjs/toolkit'

let todoid=0;
const slice=createSlice({
    name:'todoapp',
    initialState:{value:[]},
    reducers:{
        add:(state,action)=>{
            state.value.push({id:todoid++,text:action.payload})
        },
        remove:(state,action)=>{
            state.value=state.value.filter((e)=>e.id!=action.payload)
        },
        edit:(state,action)=>{
            const todo=state.value.find((e)=>e.id==action.payload.id)
            if(todo){
                todo.text=action.payload.text
            }
        }
    }
})

export const {add,remove,edit} =slice.actions
export default slice.reducer



