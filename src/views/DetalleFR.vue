<template>
   <v-app>
     <v-container>
         <v-card class="mt-5 elevation-0">
            
            <v-stepper
                v-model="e6"
                vertical
                class="elevation-0"
            >
                <v-toolbar class="elevation-0" id="cabeceraTituloMovimiento">
                    <div class="text-left">
                        <h3 id="tituloMovimiento">{{formTitulo.toUpperCase()}} <span class="red--text">N° de control {{editedItem.no_control}}</span></h3>
                    </div>
                    <v-spacer></v-spacer>
                    <v-btn
                        class="pa-5"
                        text
                        color="#1A5276"
                        :loading="btnRevertir" 
                        v-if="editedItem.estado == 'C'"
                       @click="revertirFr()"
                    >
                    <v-icon>restore</v-icon>
                    revertir
                    </v-btn>
                </v-toolbar>
                 <v-divider></v-divider>
                <v-stepper-step
                    :complete="e6 > 1"
                    step="1"
                    color="#1A5276"  
                >
                <h3 id="datosMovimiento">Datos Generales</h3>
                
                </v-stepper-step>

                <v-stepper-content step="1">
                <v-card
                    class="elevation-0"
                >
                    <v-form>
                        <div>
                             <h3 id="datosDetalle">Estado: {{status}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Unidad solicitante: {{editedItem.despacho}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Entregado por: {{editedItem.entregado_por}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Lugar de entrega: {{editedItem.lugar_entrega}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Fecha de entrega: {{fecha_entrega}}</h3>
                        </div>

                         <div class="mt-3">
                            <h3 id="datosDetalle">Solicitado por: {{editedItem.solicitado_por}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Aprobado por: {{editedItem.aprobado_por}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Recibido por: {{editedItem.recibido_por}}</h3>
                        </div>

                        <div class="mt-3">
                            <h3 id="datosDetalle">Observación: <p>{{editedItem.observacion}}</p></h3>
                        </div>
                    </v-form>
                </v-card>
                <v-btn
                    @click="e6 = 2"
                    color="#1A5276" 
                    class="white--text" 
                >
                    ver detalles
                    <v-icon class="mx-2">skip_next</v-icon>
                </v-btn>
              
                </v-stepper-content>

                <v-stepper-step
                :complete="e6 > 2"
                step="2"
                color="#1A5276"  
                >
               <h3 id="datosMovimiento">Detalles</h3>
                </v-stepper-step>

                <v-stepper-content step="2">
                <v-card
                    class="elevation-0"
                >
                    <v-toolbar class="elevation-0">
                        <v-spacer></v-spacer>
                        <v-col
                            cols="12"
                            sm="3"
                        >
                        <v-text-field
                            v-model="search"
                            label="Busqueda"
                            single-line
                            hide-details
                            dense
                            class="caption"
                            color="#1A5276"  
                            clearable
                            placeholder="Busqueda"
                            append-icon="mdi-magnify"
                        >
                        </v-text-field>
                        </v-col>
                    </v-toolbar>

                <v-data-table
                    :headers="headers"
                    :items="editedItem.articulosFR"
                    class="elevation-0 mt-3"
                    :items-per-page="10"
                    :search="search"
                    no-data-text="No se encontro ningún artículo para mostrar"
                    :footer-props="{itemsPerPageText: 'Artículos por páginas'}"
                    :loading="datos"
                    loading-text="Cargando Por favor espere..."
                    no-results-text="No se econtro ningún resultado"
                >
                    <template v-slot:[`item.estado`]="{ item }">
                        <v-tooltip top>
                            <template v-slot:activator="{on, attrs}">
                                <v-chip
                                :color="getColor(item.estado)"
                                dark
                                v-on="on"
                                v-bind="attrs"
                                >
                            
                                {{ item.estado }}
                                </v-chip>
                            </template>
                            <span v-if="item.estado == 'P'">({{item.cantidad_pedida - item.cantidad_recibida}}) Pendiente</span>
                            <span v-if="item.estado == 'C'">Completado</span>
                        </v-tooltip>
                    </template>
                </v-data-table>
                </v-card>
                <v-btn
                    color="#1A5276"
                    class="white--text"
                    @click="e6 = 1"
                >
                   atras
                    <v-icon class="mx-2">skip_previous</v-icon>
                </v-btn>
                </v-stepper-content>
            </v-stepper>
         </v-card>
     </v-container>
   </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState, mapActions} from 'vuex'
import API from '@/api'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
    data() {
        return {
            e6:1,
            datos:true,
            search:'',
            loader:null,
            btnRevertir:false,
            buscarLocalizacion:'',
            editedTitulo:-1,
            status:'',
            editedItem:{ 
                fecha_entrega:null,
                articulosFR:[
                    {
                        fk_articulo:''
                    }
                ]
            },
             headers: 
            [
                {
                text: 'Código',
                align: 'start',
                sortable: false,
                value: 'codigo'
                },
                { text: 'Artículo', value: 'descripcion'},
                { text: 'Marca', value: 'marca', filterable:false},
                { text: 'Modelo', value: 'modelo', filterable:false},
                { text: 'Cantidad pedida', value: 'cantidad_pedida', filterable:false},
                { text: 'Cantidad recibida', value: 'cantidad_recibida',filterable:false},
                { text: 'Ubicación', value: 'ubicacion',filterable:false},
                { text: 'Orden de compra', value: 'orden_compra',filterable:false},
                { text: 'Estado', value: 'estado', filterable:false},
               
            ],
        };
    },

    computed: {
        ...mapState('FR',['detallesFR']),
        formTitulo(){ 
            return this.editedTitulo === -1 ? 'detalle de fr' : ''
        },

        fecha_entrega: {
            get() {
                return this.formatoFechaEntrega(this.editedItem.fecha_entrega)
            },
            set() {
                this.editedItem.fecha_entrega = null
            }
        },
    },

    watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 600)

        this.loader = null
      },
    },

    mounted() {
        this.mostrarHistorialFR()
    },

    methods: {
        ...mapActions('FR',['mostrarArticulosFR']),
        mostrarHistorialFR: function(){
           const historial = localStorage.getItem('id_fer_encabe');
            if (!historial) {
                this.$router.push({path:'/historial-de-fr'})
            }
              this.detallesFR.id_fer_encabe = historial 
              this.datos = true
              API
              .get('detalle_historial_fr/' + this.detallesFR.id_fer_encabe)
              .then(respuesta=>{ 
                  let {data} = respuesta.data
                console.log(this.editedItem = data);
                  this.datos = false
                  if (this.editedItem.estado == 'P') {
                    this.status = 'Pendiente'
                } else if (this.editedItem.estado == 'C') {
                    this.status = 'Completado'
                }
              })
        },

        formatoFechaEntrega: function(fechEntrega) { 
          if (!fechEntrega) return null

            const [year, month, day] = fechEntrega.split('-')
            return `${day}/${month}/${year}`  
        },

         getColor: function (estado) {
            if (estado == 'P') return 'orange' 
            else if (estado =='C') return 'green'
            else return 'black'
        },

        mensajePreguntarRevertirError:function(reprobado){
            Swal.fire({
                icon: 'error',
                title: reprobado,
                showConfirmButton: false,
                timer: 1500
            })
        },

         mensajeErrorFR:function(errorFR){
            Swal.fire({
                icon: 'error',
                title: errorFR,
                showConfirmButton: false,
                timer: 1500
            })
        },

        revertirFr(){
            this.loader = 'btnRevertir'
            API
            .post('verificar_si_puede_revertir_fr', this.editedItem)
            .then(respuesta=>{
                if (respuesta.data.ok) {
                   Swal.fire({
                    title: '¿Estas seguro de revertir ese FR?',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Sí',
                    cancelButtonText:'No'
                }).then(async(result) => {
                    if (result.isConfirmed) {
                        await API.put('revertir_fr_completo',this.editedItem)
                        .then(respuesta=>{
                            if (respuesta.data.ok) {
                                this.mostrarArticulosFR()
                                this.$emit('mostrarFR');
                                this.mensajeRevertirAprobado(respuesta.data.aprobado)
                                this.$router.push({path:'/solcitudes-de-fr-pendientes'}); 
                            } 
                        })
                    }
                })
                } else if (respuesta.data.ok == false) {
                    this.mensajeErrorFR(respuesta.data.errorFR)
                } else {
                    this.mensajePreguntarRevertirError(respuesta.data.reprobado)
                }
            })
           /*  Swal.fire({
                title: '¿Estas seguro de revertir este FR?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText: 'No',
            }).then( async(result) => {
            if (result.isConfirmed) {
                try {
                    await API.put('revertir_fr_completo', this.editedItem)
                    .then(respuesta=>{
                        if (respuesta.data.ok) {
                            this.mostrarArticulosFR()
                            this.$emit('mostrarFR');
                            this.mensajeRevertirAprobado(respuesta.data.aprobado)
                            this.$router.push({path:'/solcitudes-de-fr-pendientes'}); 
                        } else if (respuesta.data.ok == false) {
                            this.mensajeErrorRevertirFr(respuesta.data.errorRevertir)
                        }
                    })
                } catch (error) {
                    if (error) {
                        Swal.fire
                            ({
                                icon: 'error',
                                title: 'Hubo un error',
                                text: 'Hubo un error, consulte con el Administrador del sistema',
                                showConfirmButton: false,
                                timer: 1500
                            })
                        }
                }
            }
            }) */
        },

        mensajeErrorRevertirFr:function(errorRevertir){
            Swal.fire({
                icon: 'error',
                title: errorRevertir,
                showConfirmButton: false,
                timer: 1500
            })
        },

        mensajeRevertirAprobado:function(aprobado){
             Swal.fire({
                icon: 'success',
                title: 'Genial!',
                text: aprobado,
                showConfirmButton: false,
                timer: 1500
                })
        },

    },
};
</script>

<style>
#cabeceraTituloMovimiento{
     padding: 13px;
     border-left: 15px solid#1F618D;
     
}

#tituloMovimiento{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 15px;
}

#estadoMovimiento{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;
    font-size: 13px;  
    padding: 3px;
}

#datosMovimiento{
    color: #1A5276;
    font-family: "Trebuchet MS", Helvetica, sans-serif;  
    font-size:15px;
}

#datosDetalle{
     font-family: "Trebuchet MS", Helvetica, sans-serif;
     font-size: 12px;
     padding: 1px;
     color:#2C3E50
}

</style>
