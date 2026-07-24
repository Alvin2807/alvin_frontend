<template>
  <v-app>
      <v-container>
          <v-card>
              <v-toolbar flat height="100" class="elevation-1">
                    <v-btn
                        color="red"
                        class="mx-5 white--text"
                        :loading="loading"
                        :disabled="loading"
                        @click="generarPdf()"
                    >
                     PDF
                    </v-btn>
                  <v-toolbar-title class="mx-auto">
                       <h3 class="text-h6 mx-auto">{{tituloTabla.toUpperCase()}}</h3>
                       <h3 class="text-center">No de control {{editedItem.no_control}}</h3>
                  </v-toolbar-title>
              </v-toolbar>
              <v-card-text>

                  <v-btn 
                    color="blue darken-4"
                    class="white--text"
                    height="50px"
                    :loading="btnRevertir"
                    @click="revertirFR()"
                  >
                      revertir fr
                    </v-btn>
                <v-stepper
                    v-model="e6"
                    vertical
                    class="mt-5"
                >
                    <v-stepper-step
                    :complete="e6 > 1"
                    step="1"
                    >
                    Datos Generales
                  
                    </v-stepper-step>

                    <v-stepper-content step="1">
                    <v-card
                        class="elevation-0"
                    >
                        <v-row>
                            <v-col 
                                cols="12"
                                sm="12"
                            >
                            <v-text-field
                                v-model="editedItem.despacho"
                                label="Unidad solicitante"
                                dense
                                class="caption mt-8"
                                color="blue darken-4 my-input"  
                                readonly
                            >
                            </v-text-field>
                            </v-col>

                            <v-col 
                                cols="12"
                                sm="3"
                            >
                            <v-text-field
                                v-model="editedItem.solicitado_por"
                                label="Solicitado por"
                                dense
                                class="caption"
                                color="blue darken-4 my-input"  
                                readonly
                            >
                            </v-text-field>
                            </v-col>

                            <v-col 
                                cols="12"
                                sm="3"
                            >
                            <v-text-field
                                v-model="editedItem.aprobado_por"
                                label="Aprobado por"
                                dense
                                class="caption"
                                color="blue darken-4 my-input"  
                                readonly
                            >
                            </v-text-field>
                            </v-col>

                            <v-col 
                                cols="12"
                                sm="3"
                            >
                            <v-text-field
                                v-model="editedItem.recibido_por"
                                label="Recibido por"
                                dense
                                class="caption"
                                color="blue darken-4 my-input"  
                                readonly
                            >
                            </v-text-field>
                            </v-col>

                            <v-col 
                                cols="12"
                                sm="3"
                            >
                            <v-text-field
                                v-model="fecha_entrega"
                                label="Fecha de entrega"
                                dense
                                class="caption"
                                color="blue darken-4 my-input"  
                                readonly
                            >
                            </v-text-field>
                            </v-col>

                            <v-col 
                                cols="12"
                                sm="6"
                            >
                            <v-text-field
                                v-model="editedItem.lugar_entrega"
                                label="Lugar de entrega"
                                dense
                                class="caption"
                                color="blue darken-4 my-input"  
                                readonly
                            >
                            </v-text-field>
                            </v-col>

                            <v-col
                                cols="12"
                                sm="6"
                                md="12"
                            >
                            <v-textarea
                                v-model="editedItem.observacion"
                                name="input-7-1"
                                label="Observación"
                                class="caption my-input"
                                color="blue darken-4"
                                no-resize
                                rows="2"
                                dense
                                readonly
                                autocomplete="off"
                            ></v-textarea>
                            </v-col>
                        </v-row>
                    </v-card>
                    <v-btn
                        color="primary"
                        @click="e6 = 2"
                    >
                        ver detalle de artículos
                        <v-icon class="mx-1">skip_next</v-icon>
                    </v-btn>
                    
                    </v-stepper-content>

                    <v-stepper-step
                    :complete="e6 > 2"
                    step="2"
                    >
                    Detalles de Artículos
                    </v-stepper-step>

                    <v-stepper-content step="2">
                    <v-card
                        class="elevation-0"
                    >
                        <v-card-text>
                            <v-toolbar flat class="elevation-1 mt-5" height="70">
                                <v-col 
                                    cols="12"
                                    sm="6"
                                    md="6"
                                >
                                    <v-text-field
                                        v-model="search"
                                        label="Busqueda"
                                        single-line
                                        hide-details
                                        outlined
                                        dense
                                        class="caption"
                                        color="blue darken-4 my-input"  
                                        clearable
                                        placeholder="Buscar por artículo"
                                        prepend-inner-icon="search"
                                    >
                                    </v-text-field>
                                </v-col>
                            </v-toolbar>
                            <v-data-table
                                :headers="headers"
                                :search="search"
                                :items="editedItem.articulosFR"
                                class="elevation-1 mt-2"
                                no-data-text="No hay artículos para mostrar"
                                :items-per-page="10"
                                :footer-props="{itemsPerPageText: 'Artículos por páginas'}"
                                noResultsText= 'No se econtro ningun artículo'
                                :loading="cargarDatos"
                                loading-text="Cargando datos por favor espere..."  
                            >
                            
                            </v-data-table>
                        </v-card-text>

                    </v-card>
                    <v-btn
                        color="primary"
                        @click="e6 = 1"
                    >
                        ver datos generales
                        <v-icon class="mx-1">skip_previous</v-icon>
                    </v-btn>
                   
                    </v-stepper-content>
                </v-stepper>
              </v-card-text>
          </v-card>
      </v-container>
  </v-app>
</template>
<script src="sweetalert2.all.min.js"></script>
<script>
import {mapState} from 'vuex'
import { mapMutations } from "vuex";
import { mapActions } from 'vuex' 
import API from '@/api'
import mpImg from '@/assets/logoMP.js';
import logoSPA from '@/assets/logoSPA.js';
import autoTable from 'jspdf-autotable';
import { jsPDF } from 'jspdf'
import 'sweetalert2/dist/sweetalert2.min.css';
export default {
   
    data() {
        return {
            editedTitulo: -1,
            loader: null,
            loading: false,
            btnRevertir:false,
            e6:1,
            search:'',
            cargarDatos: true,
            editedIndex: 1,
            editedItem: { 
                codigo:'',
                descripcion:'',
                nombre_marca:'',
                nombre_modelo:'',
                medida:'',
                orden_compra:'',
                proveedor:'',
                entregado_por:'',
                lugar_entrega:'',
                no_factura:'',
                despacho:'',
                cantidad_almacen:'',
                recibida: '',
                id_fer_detalle:'',
                estado:'',
                id_articulo:'',
                cantidad_stock:'',
                almacen:'',
                deposito:'',
                coddespacho:'',
                id_deposito:'',
                no_control:'',
                articulosFR:[
                    {

                    }
                ],
               
            },

            datosPDF: { 
                republica:'REPÚBLICA DE PANAMÁ',
                ministerio:'MINISTERIO PÚBLICO',
                direccion: 'DIRECCIÓN DE INFORMÁTICA',
                formulario:'FORMULARIO DE ENTREGA Y RECEPCIÓN DE ACTIVOS INFORMÁTICOS',
                departamento_entregante:'DEPARTAMENTO ENTREGANTE:',
                fecha_entrega:'FECHA DE ENTREGA:',
                lugar_entrega:'LUGAR DE ENTREGA:',
                descripcion_activos:'DESCRIPCIÓN DE LOS ACTIVOS A ENTREGAR',
                quien_recibe:'Quien Recibe',
                quien_entrega:'Quien Entrega (Almacen)',
                unidad_solicitante:'UNIDAD SOLICITANTE:',
                vb_encargado_responsable:'VB. Encargado Responsable (Almacen)',
                vb_encargado_responsable_2:'VB. Encargado Responsable',
                no_control:'N° control:'
            },
            

            headers: [

                {text: 'Código',value:'codigo', class:'blue-grey lighten-4'},
                {text: 'Artículo',value:'descripcion', class:'blue-grey lighten-4'},
                {text: 'Cantidad Pedida',value:'cantidad_pedida', class:'blue-grey lighten-4'},
                {text: 'Cantidad recibida',value:'cantidad_recibida', class:'blue-grey lighten-4'},
            ],
        };
    },

    watch: {
      loader () {
        const l = this.loader
        this[l] = !this[l]

        setTimeout(() => (this[l] = false), 1000)

        this.loader = null
      },
    },

    computed: {
        ...mapState('FR',['detallesFRCompletado']),
        ...mapState(['loginDatos']),

        tituloTabla () { 
            return this.editedTitulo === -1 ? 'detalle de solicitud de fr' : ''
        },

         fecha_entrega: {
            get() {
                return this.formatoFechaAproxEntrega(this.editedItem.fecha_entrega)
            },
            set() {
                this.editedItem.fecha_entrega = null
            }
        
        },
    },

    mounted() {
        this.mostrarDetallesFR(); 
    },

    methods: {
        ...mapActions('FR',['mostrarFrConfirmados']),
        ...mapMutations('FR',['mostrarFrCompletados']),

        mostrarDetallesFR: function () { 
           
            const detallesFr = localStorage.getItem('id_fer_encabe');
           if (!detallesFr) {
            this.$router.push({path:'/solicitudes-fr-confirmados'}); 
           }

           this.detallesFRCompletado.id_fer_encabe =  detallesFr
           this.cargarDatos = true
           API 
           .get('solicitudes_fr_confirmados/' + this.detallesFRCompletado.id_fer_encabe)
           .then(respuesta => { 
                let { data } = respuesta.data
                this.editedItem = data
                this.cargarDatos = false
           })
        },

        formatoFechaAproxEntrega (fechAproxEntr) {
            if (!fechAproxEntr) return null

            const [year, month, day] = fechAproxEntr.split('-')
            return `${day}/${month}/${year}`
        },

        revertirFR: function () { 
            this.loader = 'btnRevertir'
            Swal.fire({
                title: '¿Estas seguro de revertir este FR?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí',
                cancelButtonText:'No'
                }).then((result) => {
                if (result.isConfirmed) {
                for ( let i = 0; i < this.editedItem.articulosFR.length; i++) {
                    this.editedItem.articulosFR[i].usuario_modifica = this.loginDatos.fk_usuario
                }
                    /* API
                    .put('revertir_fr_completo', this.editedItem)
                    .then(respuesta=>{ 
                        if (respuesta.data.ok) {
                            this.mensajeRegistro(respuesta.data.aprobado)
                            this.mostrarDetallesFR()
                            this.$router.push({path:'/solicitudes-fr-confirmados'});
                        }
                    }) */
                    console.log(this.editedItem);
                }
                })
        },

        mensajeRegistro: function(aprobado) {
          Swal.fire( { 
            icon: 'success',
            title: 'Genial',
            text:  aprobado,
            showConfirmButton: false,
            timer:2000
          }
            
          )
        },
        generarPdf: function () { 
            this.loader = 'loading'
            const doc = new jsPDF();
            doc.setFont("helvetica", "bold");
            doc.setFontSize(10);
            doc.text(100, 20, this.datosPDF.republica, 'center')
            doc.setFontSize(10);
            doc.text(100, 30, this.datosPDF.ministerio, 'center')
            doc.setFontSize(10);
            doc.text(100, 40, this.datosPDF.direccion, 'center')
            doc.setFontSize(10);
            doc.text(100, 45, this.datosPDF.formulario, 'center').setFont(undefined, 'bold');

            //Unidad solicitante
            doc.setFontSize(8);
            doc.text(10, 55, this.datosPDF.unidad_solicitante).setFont(undefined, 'normal');
            doc.text(10, 60, this.editedItem.despacho).setFont(undefined, 'bold');

            //Departamento entregante
            doc.setFontSize(8);
            doc.text(10, 68, this.datosPDF.departamento_entregante).setFont(undefined, 'normal');
            doc.text(60, 68, this.editedItem.entregado_por).setFont(undefined, 'bold');

            //Fecha de entrega
           /*  var fecha = new Date(this.editedItem.fecha_entrega);
            var options = { year: "numeric", month: "long", day: "numeric"}; */
            doc.setFontSize(8);
            doc.text(10, 77, this.datosPDF.fecha_entrega).setFont(undefined, 'normal');
            doc.text(45, 77, this.fecha_entrega).setFont(undefined, 'bold');

            //Lugar de entrega
            doc.setFontSize(8);
            doc.text(10, 86, this.datosPDF.lugar_entrega).setFont(undefined, 'normal');
            doc.text(45, 86, this.editedItem.lugar_entrega).setFont(undefined, 'bold');

            //Descripcion de los activos a entregar
            doc.setFontSize(8);
            doc.text(10, 96, this.datosPDF.descripcion_activos).setFont(undefined, 'bold');

            //Quien entrega
            doc.setFontSize(10);
            doc.text(10, 265, this.datosPDF.quien_recibe).setFont(undefined, 'normal');
            doc.text(10, 270, this.editedItem.recibido_por).setFont(undefined, 'bold');


            //Linea de quien recibe
            doc.line(10, 260, 60, 260).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Quien entrega
            doc.setFontSize(10);
            doc.text(10, 245, this.datosPDF.quien_entrega).setFont(undefined, 'normal');

            //Linea de quien entrega
            doc.line(10, 240, 60, 240).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //VB. encargado responsable 1
            doc.setFontSize(10);
            doc.text(130, 245, this.datosPDF.vb_encargado_responsable).setFont(undefined, 'normal');

            //Linea de encargado responsable 1
            doc.line(130, 240, 198, 240).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //VB. encargado responable 2
            doc.setFontSize(10);
            doc.text(130, 265, this.datosPDF.vb_encargado_responsable_2).setFont(undefined, 'normal');
            doc.text(130, 270, this.editedItem.aprobado_por).setFont(undefined, 'bold');
            
            //Linea de encargado responsable 2
            doc.line(130, 260, 198, 260).setFont(undefined, 'bold');
            doc.setLineWidth(0.1);

            //Número de control del FR
            doc.setFontSize(10);
            doc.text(160, 30, this.datosPDF.no_control).setFont(undefined, 'normal');
            doc.setTextColor(255, 0, 0);
            doc.text(180, 30, this.editedItem.no_control).setFont(undefined, 'bold');

             let activosPDF = []
             let arrayDatos = []
            for ( let i = 0; i < this.editedItem.articulosFR.length; i++) {
                 arrayDatos[0] = this.editedItem.articulosFR[i].descripcion
                 arrayDatos[1] = this.editedItem.articulosFR[i].cantidad_pedida
                 arrayDatos[2] = this.editedItem.articulosFR[i].nombre_marca
                 arrayDatos[3] = this.editedItem.articulosFR[i].nombre_modelo
                 activosPDF.push(arrayDatos)
                 arrayDatos = []
            }

            doc.autoTable({ 
                margin: { top: 100, rigth: 100, bottom: 30 },
                theme: 'grid',
                tableWidth: 'auto',
                head: [['Dispositivo', 'Cantidad', 'Marca', 'Modelo']],
                body: activosPDF
            })

            doc.addImage(mpImg, "PNG", 15, 10, 25, 25);
            doc.addImage(logoSPA, "PNG", 45, 10, 25, 25);

            doc.save(this.editedItem.no_control);
        }

    },
};
</script>

<style>
  .custom-loader {
    animation: loader 1s infinite;
    display: flex;
  }
  @-moz-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @-webkit-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @-o-keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
  @keyframes loader {
    from {
      transform: rotate(0);
    }
    to {
      transform: rotate(360deg);
    }
  }
</style>