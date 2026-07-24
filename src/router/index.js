import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from '../views/Login.vue'
import store from '../store'



Vue.use(VueRouter)

const routes = [{
        path: '/',
        name: 'Login',
        component: Login,
    },


    {
        path: '/inicio',
        name: 'Home',

        component: () =>
            import ('../views/Home.vue'),
        children: [

            {
                path: '/orden-de-compra',
                name: 'OrdenCompra',

                component: () =>
                    import ('../views/OrdenCompra.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/proveedores',
                name: 'Proveedores',

                component: () =>
                    import ('../views/Proveedores.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/articulos',
                name: 'Articulos',

                component: () =>
                    import ('../views/Articulos.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/articulos-en-almacen',
                name: 'ArticulosAlmacen',

                component: () =>
                    import ('../views/ArticulosAlmacen.vue'),
                meta: { requireAuth: true }
            },



            {
                path: '/editar-traspaso-de-salida',
                name: 'EditarTraspasoSalida',

                component: () =>
                    import ('../views/EditarTraspasoSalida.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/nota_de_entrega',
                name: 'NotaEntrega',

                component: () =>
                    import ('../views/NotaEntrega.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/editar-traspaso-de-entrada',
                name: 'EditarTraspasoEntrada',

                component: () =>
                    import ('../views/EditarTraspasoEntrada.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/marcas',
                name: '/Marcas',

                component: () =>
                    import ('../views/Marcas.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/modelos',
                name: 'Modelos',

                component: () =>
                    import ('../views/Modelos.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/grupos',
                name: 'Grupos',

                component: () =>
                    import ('../views/Grupos.vue'),
                meta: { requireAuth: true }
            },


            {
                path: '/subgrupos',
                name: 'SubGrupos',

                component: () =>
                    import ('../views/SubGrupos.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/unidades-de-medidas',
                name: 'Unidad',

                component: () =>
                    import ('../views/Unidad.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/perfil',
                name: 'Perfil',

                component: () =>
                    import ('../views/Perfil.vue'),
                meta: { requireAuth: true },
            },


            {
                path: '/solicitudes',
                name: 'Solicitudes',

                component: () =>
                    import ('../views/Solicitudes.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/solcitudes-de-fr-pendientes',
                name: 'ListadoFR',

                component: () =>
                    import ('../views/ListadoFR.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/detalle-de-fr',
                name: 'DetalleFR',

                component: () =>
                    import ('../views/DetalleFR.vue'),
                meta: { requireAuth: true }

            },


            {
                path: '/crearFR',
                name: 'CrearFR',

                component: () =>
                    import ('../views/CrearFR'),
                meta: { requireAuth: true }

            },

            {
                path: '/historial-de-fr',
                name: 'HistorialFR',

                component: () =>
                    import ('../views/HistorialFR.vue'),
                meta: { requireAuth: true }

            },



            {
                path: '/editar-fr',
                name: 'EditarFR',

                component: () =>
                    import ('../views/EditarFR'),
                meta: { requireAuth: true }

            },

            {
                path: '/porcentajes',
                name: 'Porcentajes',

                component: () =>
                    import ('../views/Porcentajes.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/depositos',
                name: 'Depositos',

                component: () =>
                    import ('../views/Depositos.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/colores',
                name: 'Colores',

                component: () =>
                    import ('../views/Colores.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/detalles-de-articulos',
                name: 'detallesArticulos',

                component: () =>
                    import ('../views/DetallesArticulos.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/crearDetalles',
                name: 'CrearDetalles',

                component: () =>
                    import ('../views/CrearDetalles.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/manual',
                name: 'Manual',

                component: () =>
                    import ('../views/Manual.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/inicio',
                name: 'Inicio',

                component: () =>
                    import ('../views/Inicio.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/confirmarSolicitud',
                name: 'confirmarSolicitud',

                component: () =>
                    import ('../views/ConfirmarSolicitud.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/confirmarFR',
                name: 'ConfirmarFR',

                component: () =>
                    import ('../views/ConfirmarFR.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/detalle-de-articulo-en-almacen',
                name: 'DetalleArticuloAlmacen',

                component: () =>
                    import ('../views/DetalleArticuloAlmacen.vue'),
                meta: { requireAuth: true }

            },




            /* {
                path: '/detalle-de-articulo',
                name: 'DetalleArticulo',

                component: () =>
                    import ('../views/DetalleArticulo.vue'),
                meta: { requireAuth: true }
            }, */


            {
                path: '/caja-menuda',
                name: 'CajaMenuda',

                component: () =>
                    import ('../views/CajaMenuda.vue'),
                meta: { requireAuth: true }
            },


            {
                path: '/categorias',
                name: 'Categorias',

                component: () =>
                    import ('../views/Categorias.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/localizaciones',
                name: 'Localizaciones',

                component: () =>
                    import ('../views/Localizaciones.vue'),
                meta: { requireAuth: true }
            },


            {
                path: '/detalles-de-solicitud-caja-menuda',
                name: 'DetalleCaja',

                component: () =>
                    import ('../views/DetalleCaja.vue'),
                meta: { requireAuth: true }
            },


            {
                path: '/editar-orden-compra',
                name: 'EditarOrden',

                component: () =>
                    import ('../views/EditarOrden.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/editar-caja-menuda',
                name: 'EditarCaja',

                component: () =>
                    import ('../views/EditarCaja.vue'),
                meta: { requireAuth: true }
            },


            {
                path: '/traspaso_de_salida',
                name: 'TraspasoSalida',

                component: () =>
                    import ('../views/TraspasoSalida.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/editar_nota_de_entrega',
                name: 'EditarNotaEntrega',

                component: () =>
                    import ('../views/EditarNotaEntrega.vue'),
                meta: { requireAuth: true }
            },

            {
                path: '/traspaso_de_entrada',
                name: 'TraspasoEntrada',

                component: () =>
                    import ('../views/TraspasoEntrada.vue'),
                meta: { requireAuth: true }


            },

            {
                path: '/listado_de_traspaso',
                name: 'ListadoTraspaso',

                component: () =>
                    import ('../views/ListadoTraspaso.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/ubicaciones',
                name: 'Ubicaciones',

                component: () =>
                    import ('../views/Ubicaciones.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/mis_solicitudes',
                name: 'MisSolicitudes',

                component: () =>
                    import ('../views/MisSolicitudes.vue'),
                meta: { requireAuth: true }

            },

            {
                path: '/detalle_de_mi_solicitud',
                name: 'DetalleSolicitud',

                component: () =>
                    import ('../views/DetalleSolicitud.vue'),
                meta: { requireAuth: true }

            },


        ]

    }




]

const router = new VueRouter({
    mode: 'hash',
    base: process.env.BASE_URL,
    routes
})

router.beforeEach((to, from, next) => {
    // Usamos to para verificar si requiera autenticación
    const protectedRoute = to.meta.requireAuth ? to.meta.requireAuth : false
        // Procedemos a verificar el token
    if (protectedRoute && store.state.loginDatos.fk_usuario === '') {
        next({ name: 'Login' })
    } else {
        next()
    }


})

export default router