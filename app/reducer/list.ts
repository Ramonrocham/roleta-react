import { item } from "../type/item"

type addAction = {
    type: 'add',
    payload: {
        id: number,
        data: string
    }
}

type removeAction = {
    type: 'remove',
    payload: {
        id: number,
        data: null
    }
}

type toggleAction = {
    type: 'toggle',
    payload: {
        id: number,
        data: string
    }
}

type listActions = addAction | removeAction | toggleAction;

export const listReducer = (list: item[], action: listActions) => {
    switch(action.type){
        case 'add':
            return [...list, {
                id: action.payload.id,
                data: action.payload.data
            }]
        case 'remove':
            return list.filter(item => item.id !== action.payload.id);
        case 'toggle':
            return list.map(item => {
                if(item.id === action.payload.id){
                    return { ...item, data: action.payload.data };;
                }
                return item;
            });
        default:
            return list;
    }
}