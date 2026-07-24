import Vue from 'vue'
import Vuex from 'vuex'
import API from '@/api'
Vue.use(Vuex)

export default new Vuex.Store({
    state: {
        detallesArticulos: {
            id_articulo: '',
            codigo: '',
            descripcion: '',
            nombre_marca: '',
            nombre_modelo: '',
            cantidad_stock: '',
            garantia: '',
            cantidad_minima: '',
            cantidad_almacen: '',
            ultimo_precio: '',
            precio_promedio: ''
        },
        verDetalleArticulo: '' //Vista de detalles de Articulos
    },
    mutations: {
        verDetallesArticulos(state, payload) {
            state.detallesArticulos = payload
            state.verDetalleArticulo = payload

        },

        traerDetallesArticulos(state, payload) {
            state.verDetalleArticulo = payload
                //state.detallesArticulos = payload //Muestra el segundo mapstate que esta fuera del objecto
        }


    },
    actions: {
        mostrarDetallesArticulos: function(context) {
            API
                .get('vistasArticulos')
                .then(respuesta => {
                    console.log(respuesta.data)
                    context.commit('traerDetallesArticulos', respuesta.data)
                })
        },

    },

})