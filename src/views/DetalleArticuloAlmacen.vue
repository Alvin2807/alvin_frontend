<template>
    <v-app>
        <v-container>
            <v-card class="elevation-0">
                <v-toolbar class="elevation-0" id="cabeceraTitulo">
                    <div>
                        <h3 id="titulo">{{formTitulo.toUpperCase()}}</h3>
                    </div>
                    <v-spacer></v-spacer>
                    <v-btn
                        class="elavation-0"
                        outlined
                        small
                        text
                        dark
                        color="red"
                        @click="salir()"
                        >
                    <v-icon dark>close</v-icon>
                    </v-btn>
                </v-toolbar>
                <v-card-text>
                    <v-form>
                        <v-row class="mt-3">
                            <v-col
                                cols="12"
                                sm="2"
                                >
                                <v-text-field
                                    v-model="editedItem.codigo"
                                    type="text"
                                    color="#1A5276"
                                    label="Código de artíulo"
                                    class="caption my-input"
                                    dense
                                    readonly
                                    autocomplete="off"
                                >
                                </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="4"
                                >
                                <v-text-field
                                    v-model="editedItem.descripcion"
                                    type="text"
                                    color="#1A5276"
                                    label="descripcion"
                                    class="caption my-input"
                                    dense
                                    readonly
                                    autocomplete="off"
                                >
                                </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="2"
                                >
                                <v-text-field
                                    v-model="editedItem.marca"
                                    type="text"
                                    color="#1A5276"
                                    label="Marca"
                                    class="caption my-input"
                                    dense
                                    readonly
                                    autocomplete="off"
                                >
                                </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="3"
                                >
                                <v-text-field
                                    v-model="editedItem.modelo"
                                    type="text"
                                    color="#1A5276"
                                    label="Modelo"
                                    class="caption my-input"
                                    dense
                                    readonly
                                    autocomplete="off"
                                >
                                </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="1"
                                >
                                <v-text-field
                                    v-model="editedItem.cantidad_almacen"
                                    type="text"
                                    color="#1A5276"
                                    label="Cant. en almacén"
                                    class="caption my-input"
                                    dense
                                    readonly
                                    autocomplete="off"
                                >
                                </v-text-field>
                            </v-col>
                        </v-row>
                    </v-form>
                    <v-toolbar flat>
                         <v-spacer></v-spacer>
                        <v-col
                            cols="3"
                            sm="3"
                        >
                        <v-text-field
                            v-model="search"
                            label="Busqueda"
                            single-line
                            dense
                            hide-details
                            clearable
                            class="caption"
                            color="#1A5276"  
                            placeholder="Busqueda"
                            append-icon="mdi-magnify"
                            >
                        </v-text-field>
                        </v-col>
                    </v-toolbar>
                    <v-data-table
                        :headers="headers"
                        :items="editedItem.articulos"
                        class="elevation-0"
                        :items-per-page="10"
                        :search="search"
                        no-data-text="No se encontro ningún solicitud para mostrar"
                        :footer-props="{itemsPerPageText: 'Solicitudes por páginas'}"
                        :loading="datosInfo"
                        loading-text="Cargando por favor espere..."
                        no-results-text="No se econtro ningún resultado"
                    >
                    <template v-slot:[`item.actions`]="{ item }">
                      <v-tooltip top>
                          <template v-slot:activator="{on,attrs}">
                            <v-btn
                                class="mx-3"
                                small
                                text
                                fab
                                v-on="on"
                                v-bind="attrs"
                                color="#1A5276"
                                v-if="rolesUsuarios.usuarioRol1 ===  permisoDesactivar.rol"
                                @click="verDetalle(item)"
                            >
                            <v-icon>edit</v-icon>
                            </v-btn>
                          </template>
                          <span>Ver solicitud</span>
                      </v-tooltip>
                    </template>
                    <v-progress-linear
                        indeterminate
                        slot="progress"
                        v-show="progressBar"
                        color="#1A5276"
                    >
                    </v-progress-linear>
                    </v-data-table>
                </v-card-text>
            </v-card>
        </v-container>
        <v-overlay
            :value="overlay"
            :opacity="opacity"
        >
            <v-progress-circular
                indeterminate
                color= "#1A5276"
                size="200"
                width="15"
            >
            </v-progress-circular>
        </v-overlay>
    </v-app>
</template>
<script>
import {mapState} from 'vuex'
import API from '@/api'
export default {
    name: 'SiFrontendDetalleArticuloAlmacen',

    data() {
        return {
            titulo: -1,
            overlay:false,
            opacity:0,
            progressBar:true,
            datosInfo:true,
            search:'',
            datos:{
                id_articulo:''
            },
            editedItem:{},
            headers: 
            [
                {text: 'Tipo de solicitud',value: 'tipo_solicitud'},
                { text: 'Orden de compra', value: 'orden_compra'},
                { text: 'No de caja menuda', value: 'no_caja_menuda'},
                { text: 'Cant. almacén', value: 'cantidad_almacen'},
                { text: 'Estado de solicitud', value: 'estado_solicitud', filterable:false},
                { text: 'Accion', value: 'actions', sortable: false}
            ],
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios']),
        
        formTitulo(){
            return this.titulo === -1 ? 'detalle de artículo en almacén' : ''
        },

        permisoDesactivar () { 
            return this.loginDatos
        },
    },

    mounted() {
        this.informacion()
    },

    methods: {

        informacion(){
            const codigo_despacho = localStorage.getItem('codigo_despacho');
            if (!codigo_despacho) {
                this.$router.push({path:'/'})
            }

            this.loginDatos.codigo_despacho = codigo_despacho
            this.mostrarData()
        },

        salir(){
            this.overlay = true
            setTimeout(()=>{
                this.overlay = false
                this.$router.push({path:'/inicio'})
            },3000)
        },

        async mostrarData(){
            const articulos = localStorage.getItem('id_articulo')
            if (!articulos) {
                this.$router.push({path:'/articulos_en_almacen'})
            }

            this.datosInfo = true
            this.datos.id_articulo = articulos
            const respuesta = await API.get('detalle_de_articulos_en_almacen/' + articulos)
            this.editedItem = respuesta.data.data;
            this.datosInfo = false
            return

        },

        verDetalle(item){
            if (item.fk_tipo_solicitud == 1) {
                this.overlay = true
                setTimeout(()=>{
                    this.overlay = false
                    localStorage.setItem('id_solicitud', item.fk_solicitud);
                    this.$router.push({path:'/detalle_de_mi_solicitud'})
                },3000) 
            }
        }
    },
};
</script>

<style>
#cabeceraTitulo{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

#titulo{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;  
}

.my-input input{
  text-transform: uppercase;
}
</style>