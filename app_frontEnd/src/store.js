import { createStore } from 'vuex'

export const store = createStore({
    state () {
        return {
            petId: 0
        }
    },
    mutations: {
        updatePetId: (state, petId) => {
            state.petId = petId
        }
    }
})