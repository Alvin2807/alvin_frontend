import Vue from 'vue'
import Vuex from 'vuex'
import API from '@/api'
Vue.use(Vuex)

const FR = ({
    namespaced: true,
    state: {
        detallesFR: {
            id_fer_encabe: '',
            codigo: '',
            estatus: '',
            no_control: '',
            despacho: '',
            aprobado_por: '',
            solicitado_por: '',
            entregado_por: '',
            fecha_entrega: '',
            lugar_entrega: '',
            recibido_por: '',
        },

        frAriculos: '',

        detallesFRCompletado: {
            id_fer_encabe: '',
            codigo: '',
            estatus: '',
            no_control: '',
            despacho: '',
            aprobado_por: '',
            entregado_por: '',
            fecha_entrega: '',
            lugar_entrega: '',
            recibido_por: '',
        },

        frCompletado: ''


    },
    mutations: {

        datosFR(state, payload) {
            state.frAriculos = payload


        },

        mostarFRPendientes(state, payload) {
            state.detallesFR = payload
        },

        mostrarFrCompletados(state, payload) {
            state.detallesFRCompletado.id_fer_encabe = payload.id_fer_encabe
        },


        datosFr(state, payload) {
            state.frCompletado = payload
        },




    },
    actions: {

        mostrarArticulosFR: function(context) {
            API
                .get('fr')
                .then(respuesta => {
                    context.commit('datosFR', respuesta.data.PendientesFR)
                })
        },

        mostrarFrConfirmados: function(context) {
            API
                .get('listado_fr_confirmados')
                .then(respuesta => {
                    context.commit('datosFr', respuesta.data.data)
                })
        },

    },

})

export default FR