<template>
    <v-app>
        <v-container>
            <v-stepper
                v-model="formulario"
                vertical
                class="elevation-0"
            >
                <v-toolbar class="elevation-0"  id="cabecera" flat>
                    <div class="text-center">
                        <h3 id="titulo">{{tituloFormulario.toUpperCase()}}
                            <span>{{editedItem.no_caja_menuda}}</span>
                        </h3>
                    </div>
                </v-toolbar>
                <v-stepper-step
                    :complete="formulario > 1"
                    step="1"
                    color="#1A5276"
                >
                <h3 id="datosFormulario">Datos Generales</h3>
                </v-stepper-step>
                <v-stepper-content step="1">
                    <v-card class="elevation-0">
                        <v-row class="mt-3">
                            <v-col
                                cols="12"
                                sm="3"
                            >
                            <v-text-field
                                v-model="editedItem.no_caja_menuda"
                                type="text"
                                color="#1A5276"
                                label=" N° de caja menuda"
                                class="caption my-input"
                                maxlength="10"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="3"
                            >
                                <v-text-field
                                v-model="editedItem.no_nota"
                                type="text"
                                color="#1A5276"
                                maxlength="20"
                                label="N° de nota"
                                dense
                                class="caption my-input"
                                autocomplete="off"
                                readonly
                                >
                                </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="6"
                                md="2"
                            >
                            <v-text-field
                                v-model="fecha_nota"
                                type="text"
                                color="#1A5276"
                                label="Fecfa de nota"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="2"
                            >
                            <v-text-field
                                v-model="editedItem.no_factura"
                                type="text"
                                color="#1A5276"
                                maxlength="50"
                                label="N° de factura"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="2"
                            >
                            <v-text-field
                                v-model="fecha_factura"
                                type="text"
                                color="#1A5276"
                                label="Fecfa de factura"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="12"
                            >
                            <v-text-field
                                v-model="editedItem.solicitado_por"
                                type="text"
                                color="#1A5276"
                                label="Departamento"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="4"
                            >
                            <v-text-field
                                v-model="editedItem.seccion_interna"
                                type="text"
                                color="#1A5276"
                                label="Sección interna"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="4"
                            >
                            <v-text-field
                                v-model="editedItem.nombre_solicitante"
                                type="text"
                                color="#1A5276"
                                label="Solicitado por"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="4"
                            >
                            <v-text-field
                                v-model="editedItem.aprobado_por"
                                type="text"
                                color="#1A5276"
                                label="Aprobado por"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="4"
                            >
                            <v-text-field
                                v-model="editedItem.proveedor"
                                type="text"
                                color="#1A5276"
                                label="Proveedor"
                                class="caption my-input"
                                dense
                                autocomplete="off"
                                readonly
                            >
                            </v-text-field>
                            </v-col>
                            <v-col
                                cols="12"
                                sm="12"
                            >
                                <v-textarea
                                    v-model="editedItem.observacion"
                                    label="Observación"
                                    class="caption"
                                    color="#1A5276"
                                    hint="La observación solo puede ser menos de 100 caracteres."
                                    no-resize
                                    rows="2"
                                    dense
                                    autocomplete="off"
                                    readonly
                                >
                                </v-textarea>
                            </v-col>
                        </v-row>
                    </v-card>
                    <v-btn
                        color="#1A5276"
                        class="white--text"
                        @click="formulario = 2"
                    >
                        siguiente
                        <v-icon class="mx-1">skip_next</v-icon>
                    </v-btn>
                </v-stepper-content>

                <v-stepper-step
                    :complete="formulario > 2"
                    step="2"
                    color="#1A5276"
                >
                 <h3 id="datosFormulario">Detalle de artículos</h3>
                </v-stepper-step>

                <v-stepper-content step="2">
                    <v-card class="elevation-0">
                        <v-toolbar flat>
                            <v-spacer></v-spacer>
                            <v-btn
                                color="#1A5276"
                                class="white--text elvation-0"
                                @click="formulario = 1"
                            >
                            atras
                            <v-icon class="mx-1 white--text">skip_previous</v-icon>
                            </v-btn>
                            <v-col
                                cols="3"
                                sm="3"
                            >
                                <v-text-field
                                    v-model="search"
                                    label="Buscar por código y artículo"
                                    single-line
                                    dense
                                    hide-details
                                    clearable
                                    class="caption"
                                    color="#1A5276"  
                                    placeholder="Buscar por código y artículo"
                                    append-icon="mdi-magnify"
                                >
                                </v-text-field>
                            </v-col>

                        </v-toolbar>
                        <v-data-table
                        class="mt-3 elevation-0"
                        no-data-text="No hay artículos para mostrar"
                        :footer-props="{itemsPerPageText: 'Artículos por páginas'}"
                        no-results-text="No se econtro ningún resultado"
                        :items-per-page="5"
                        :headers="headers"
                        :items="editedItem.articulosCompras"
                        :search="search"
                        :loading="datosInfo"
                        loading-text="Cargando por favor espere..."
                        >
                        <v-progress-linear v-show="progressBar" slot="progress" color="#1A5276" indeterminate></v-progress-linear>
                        </v-data-table>
                    </v-card>

                </v-stepper-content>
            </v-stepper>
        </v-container>

    </v-app>
</template>
<script>
import {mapState} from 'vuex'
import API from '@/api'
export default {
    name: 'SiFrontendDetalleCaja',

    data() {
        return {
            formulario: 1,
            titulo: -1,
            datosInfo: true,
            progressBar:true,
            search:'',
            editedItem:{

            },
            headers: 
            [
                {text: 'Código', align: 'start', sortable: false, value: 'codigo'},
                { text: 'Descripción', value: 'descripcion'},
                { text: 'Marca', value: 'marca',filterable:false},
                { text: 'Modelo', value: 'modelo',filterable:false},
                { text: 'Cant. pedida', value: 'cantidad_pedida',filterable:false},
                { text: 'Cant. recibida', value: 'cantidad_recibida',filterable:false},
                { text: 'Estado', value: 'estado_detalle',filterable:false},
               
            ],
        };
    },

    computed: {
        ...mapState(['loginDatos','rolesUsuarios','datos']),
        tituloFormulario(){
            return this.titulo === -1 ? 'detalle de caje menuda ' : ''
        },

        fecha_nota: {
            get() {
                return this.formatoFechaNota(this.editedItem.fecha_nota)
            },
            set() {
                this.editedItem.fecha_nota = null
            }
        },

        fecha_factura: {
            get() {
                return this.formatoFechaFactura(this.editedItem.fecha_factura)
            },
            set() {
                this.editedItem.fecha_factura = null
            }
        },
    },

    mounted() {
        this.informacion()
    },

    methods: {
        informacion(){
           const codigo_despacho = localStorage.getItem('codigo_despacho')
            if (!codigo_despacho) {
                this.$router.push({path:'/'})
            }
                this.loginDatos.codigo_despacho = codigo_despacho
                this.mostrarData()
        },

        async mostrarData(){
           const solicitudes = localStorage.getItem('id_solicitud')
            if ( !solicitudes) {
                this.$router.push({path:'/'}); 
            } 
            this.datosInfo = true
            this.datos.id_solicitud = solicitudes 
            const respuesta = await API.get('detalle_de_solicitud_caja_menuda/' + this.datos.id_solicitud)
            this.editedItem = respuesta.data.data;
            this.datosInfo = false
        },

        formatoFechaNota (fechNota) {
            if (!fechNota) return null
                const [year, month, day] = fechNota.split('-')
            return `${day}/${month}/${year}`
        },

        formatoFechaFactura (fechFcatura) {
            if (!fechFcatura) return null
                const [year, month, day] = fechFcatura.split('-')
            return `${day}/${month}/${year}`
        },
    },
};
</script>
<style>
#cabecera{
  padding: 13px;
  border-left: 15px solid#1F618D; 
  border-right: 1px solid #EEEEEE;
  border-top: 1px solid #EEEEEE;
  border-bottom: 1px solid #EEEEEE;
}

#titulo{
  font-family: "Trebuchet MS", Helvetica, sans-serif;
  color: #1A5276;
  font-size: 15px;
}

#datosFormulario{
  color: #1A5276;
  font-family: "Trebuchet MS", Helvetica, sans-serif;  
  font-size:15px;
}
</style>