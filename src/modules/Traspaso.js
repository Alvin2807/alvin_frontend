import Vue from 'vue'
import Vuex from 'vuex'
import API from '@/api'
Vue.use(Vuex)

const TRASPASO = ({
    namespaced: true,
    state: {
        movimientoTraspaso: {
            id_movimiento_enc: '',
            fk_despacho_origen: '',
            fk_despacho_destino: '',
            no_movimiento: '',
            estado: '',
            despacho_origen: '',
            despacho_destino: '',
            tipo_movimiento: ''
        },

        movimientos: ''
    },

    mutations: {
        datosMovimientos(state, payload) {
            state.movimientos = payload
            state.movimientoTraspaso = payload

        },

        mostrarTraspasoPendientes(state, payload) {
            state.movimientoTraspaso = payload
        }
    },

    actions: {
        mostrarTraspasoMovimientosPendientes: function(context) {
            API
                .get('mostrar_traspaso_pendiente')
                .then(respuesta => {
                    context.commit('datosMovimientos', respuesta.data.TraspasosPendientes);
                })
        }
    }
})

export default TRASPASO