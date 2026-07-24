import Vue from 'vue'
import Vuex from 'vuex'
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
import CajaMenuda from '../modules/CajaMenuda'
import Articulo from '../modules/Articulo'
import FR from '../modules/FR'
import Traspaso from '../modules/Traspaso'

Vue.use(Vuex)

export default new Vuex.Store({
    state: {
        datos: {
            id_solicitud: '',
            orden_compra: '',
            no_nota: '',
            fecha_nota: '',
            fecha_orden: '',
            fecha_factura: '',
            codigo_proveedor: '',
            proveedor: '',
            total: '',
            sub_total: '',
            itbms: '',
            direccion: '',
            contacto: '',
            telefono1: '',
            almacen: '',
            estatus: '',
            no_factura: '',
            ruc: '',
            email: '',
            fecha_real_entrega: '',
            no_solicitud_linea: '',
            no_solicitud_bienes: '',
            dv: '',
            solicitado_por: '',
            aprobado_por: '',
            plazo_entrega: '',
            fecha_aprox_entrega: '',
            despacho_interno: '',
            fk_solicitado: '',
            fk_seccion: '',
            cod_despacho: '',
            codigo_despacho: '',
            id_proveedor: '',
            unidad_solicitante: ''

        },

        //Variables de notificación de ordenes pendientes
        ordenesPendientes: {
            id_solicitud: '',
            estado: ''
        },

        ordenesCompletadas: {
            id_solicitud: '',
            orden_compra: '',
            fecha_orden: '',
            no_nota: '',
            fecha_nota: '',
            no_factura: '',
            fecha_factura: '',
            proveedor: '',
            aprobado_por: '',
            no_solicitud_bienes: '',
            no_solicitud_linea: '',
            plazo_entrega: '',
            fecha_real_entrega: '',
            sub_total: '',
            itbms: '',
            total: '',
            estado: '',
            codigo_proveedor: '',
            direccion: '',
            contacto: '',
            dv: '',
            ruc: '',
            telefono1: '',
            email: '',
            solicitado_por: ''
        },
        ordenCompletada: '',

        ordenPendiente: '',

        //Variables de login
        loginDatos: {
            apellido: '',
            cedula: '',
            correo: '',
            nombre: '',
            usuario: '',
            despacho: '',
            descripcion: '',
            codigo_despacho: '',
        },

        rolesUsuarios: {
            usuarioRol1: '1', //Crear, Modificar, consultar, reportes, eliminar, y desactivar//
            usuarioRol2: '2' //Crear, Consultar, reportes
        },

        pendientes: '',
        loginInfo: '',
        ordenesCompras: '',
        verDetalleArticulo: '' //Vista de detalles de Articulos

    },
    mutations: {

        mostarAriculosPendientes(state, payload) {
            state.datos = payload
        },



        mostrarOrdenesCompletadas(state, payload) {
            state.ordenesCompletadas.id_solicitud = payload.id_solicitud
        },

        datosOrden(state, payload) {
            state.ordenCompletada = payload
        },

        mostrarDetallesLogin(state, payload) {
            state.loginDatos = payload
        },

        asignarTotal(state, payload) {
            state.pendientes = payload
            state.Pendientes = payload
        },

        accederLogin(state, payload) {
            state.loginInfo = payload
        },

    },
    actions: {
        mostrarSolicitudPendientes: function(context) {
            API
                .get('mostrar_ordenes_pendientes')
                .then(respuesta => {
                    context.commit('asignarTotal', respuesta.data.Pendientes)
                })
        },


        mostrarOrdenes: function(context) {
            API
                .get('solicitudes_completadas')
                .then(respuesta => {
                    context.commit('datosOrden', respuesta.data.data)
                })
        },

        //Mostrar Información del login una vez inicia session
        iniciarSession: function(context) {
            API
                .post('login')
                .then(respuesta => {
                    context.commit('accederLogin', respuesta.data)
                })
        }
    },
    modules: {
        CajaMenuda,
        Articulo,
        FR,
        Traspaso
    },


})