import Vue from 'vue'
import Vuex from 'vuex'
import API from '@/api'
Vue.use(Vuex)

export default new Vuex.Store({
    state: {
        CajaMenuda: {
            id_solicitud: '',

        },

        solicitudCaja: '',

    },
    mutations: {

        mostarSolicitudCaja(state, payload) {
            state.CajaMenuda = payload
        },

        asignarDatos(state, payload) {
            state.solicitudCaja = payload
            state.total_solicitud_caja = payload
        },

    },
    actions: {
        mostrarSolicitud: function(context) {
            API
                .get('solicitud_caja_menuda')
                .then(respuesta => {
                    context.commit('asignarDatos', respuesta.data.total_solicitud_caja)
                })
        },
    },

})